#!/usr/bin/env node
/**
 * wish-code.js — Claude Code 同核 CLI Agent（单文件，零依赖）
 *
 * 一句话愿望示例：
 *   node wish-code.js "帮我把这个仓库的 README 翻译成英文"
 *
 * 模式：
 *   默认        调用 Anthropic Messages API（需要环境变量 ANTHROPIC_API_KEY）
 *   --mock      离线脚本规划器，用于无网络/无密钥时验证整条工具循环
 *   --yes       跳过写入/命令的人工确认（CI 或演示用，慎用）
 *
 * 工具：read_file / write_file / list_dir / search / run_command
 * 安全：写文件与执行命令默认需要人工确认；灾难性命令模式直接拒绝。
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { spawn } = require('child_process');

// ---------- 配置 ----------
const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const val = (f, d) => { const i = args.indexOf(f); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const CFG = {
  mock: has('--mock'),
  autoYes: has('--yes'),
  model: val('--model', process.env.WISH_MODEL || 'claude-sonnet-4-5'),
  apiKey: process.env.ANTHROPIC_API_KEY || '',
  baseUrl: process.env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com',
  maxTurns: parseInt(val('--max-turns', '25'), 10),
  cwd: process.cwd(),
};
const wish = args.filter((a) => !a.startsWith('--') && !(['--model', '--max-turns'].includes(args[args.indexOf(a) - 1]))).join(' ').trim();

const SESSION_DIR = path.join(CFG.cwd, '.wishcode');
if (!fs.existsSync(SESSION_DIR)) fs.mkdirSync(SESSION_DIR, { recursive: true });
const LOG = path.join(SESSION_DIR, 'session.jsonl');
const logEvent = (obj) => fs.appendFileSync(LOG, JSON.stringify({ ts: new Date().toISOString(), ...obj }) + '\n');

// ---------- 系统提示词 ----------
const SYSTEM = [
  '你是 wish-code，一个运行在用户本机的命令行编程代理，行为准则参照 Claude Code。',
  '工作目录: ' + CFG.cwd,
  '规则:',
  '1. 先读后写：修改任何文件前先用 read_file/list_dir 了解现状。',
  '2. 最小变更：只做满足请求的最小一致修改。',
  '3. 如实报告：只声明你实际验证过的结果，禁止编造测试或输出。',
  '4. 危险操作（删除、覆盖、执行命令）必须停下等待用户确认。',
  '5. 完成时给出简洁总结：改了什么文件、验证方式、遗留风险。',
].join('\n');

// ---------- 工具定义（Anthropic tool_use schema） ----------
const TOOLS = [
  { name: 'read_file', description: '读取文本文件内容', input_schema: { type: 'object', properties: { path: { type: 'string', description: '相对或绝对路径' } }, required: ['path'] } },
  { name: 'write_file', description: '写入文本文件（会覆盖，需用户确认）', input_schema: { type: 'object', properties: { path: { type: 'string' }, content: { type: 'string' } }, required: ['path', 'content'] } },
  { name: 'list_dir', description: '列出目录内容', input_schema: { type: 'object', properties: { path: { type: 'string', description: '默认当前目录' } }, required: [] } },
  { name: 'search', description: '按正则搜索文件内容', input_schema: { type: 'object', properties: { pattern: { type: 'string' }, path: { type: 'string' } }, required: ['pattern'] } },
  { name: 'run_command', description: '执行 shell 命令（需用户确认）', input_schema: { type: 'object', properties: { command: { type: 'string' } }, required: ['command'] } },
];

// ---------- 工具实现 ----------
const resolveP = (p) => path.isAbsolute(p) ? p : path.join(CFG.cwd, p);
const DENY_RE = /rm\s+-[rf]{1,2}|rmdir\s+\/s|Remove-Item[\s\S]*-Recurse|format\s+[a-z]:|del\s+\/s|mkfifo|:\(\)\{|chmod\s+777\s+\//i;

function toolReadFile({ path: p }) {
  const fp = resolveP(p);
  if (!fs.existsSync(fp)) return 'ERROR: 文件不存在 ' + p;
  const st = fs.statSync(fp);
  if (st.size > 200 * 1024) return 'ERROR: 文件超过 200KB，请用 search 定位后再读';
  return fs.readFileSync(fp, 'utf8');
}
function toolListDir({ path: p }) {
  const fp = resolveP(p || '.');
  return fs.readdirSync(fp, { withFileTypes: true })
    .map((e) => (e.isDirectory() ? e.name + '/' : e.name)).join('\n') || '(空目录)';
}
function toolWriteFile({ path: p, content }) {
  const fp = resolveP(p);
  fs.mkdirSync(path.dirname(fp), { recursive: true });
  fs.writeFileSync(fp, content, 'utf8');
  return 'OK: 已写入 ' + p + ' (' + Buffer.byteLength(content) + ' bytes)';
}
function toolSearch({ pattern, path: p }) {
  const re = new RegExp(pattern, 'i');
  const root = resolveP(p || '.');
  const out = [];
  const walk = (dir) => {
    if (out.length >= 50) return;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (['node_modules', '.git', '.wishcode'].includes(e.name)) continue;
      const fp = path.join(dir, e.name);
      if (e.isDirectory()) { walk(fp); continue; }
      try {
        const lines = fs.readFileSync(fp, 'utf8').split('\n');
        lines.forEach((l, i) => { if (re.test(l) && out.length < 50) out.push(fp.replace(CFG.cwd, '.') + ':' + (i + 1) + ': ' + l.trim().slice(0, 160)); });
      } catch { /* 二进制跳过 */ }
    }
  };
  walk(root);
  return out.length ? out.join('\n') : '(无匹配)';
}
function toolRunCommand({ command }) {
  if (DENY_RE.test(command)) return 'REFUSED: 命令匹配灾难性模式，已拒绝执行。如确需执行请人工手动运行。';
  return new Promise((res) => {
    const child = spawn(command, { shell: true, cwd: CFG.cwd, timeout: 60000 });
    let out = '';
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { out += d; });
    child.on('close', (code) => res('exit=' + code + '\n' + (out.slice(0, 8000) || '(无输出)')));
    child.on('error', (e) => res('ERROR: ' + e.message));
  });
}

const TOOL_IMPL = { read_file: toolReadFile, write_file: toolWriteFile, list_dir: toolListDir, search: toolSearch, run_command: toolRunCommand };
const NEEDS_CONFIRM = new Set(['write_file', 'run_command']);

async function confirm(name, input) {
  if (CFG.autoYes) { console.log('  [auto-yes] ' + name + ' ' + JSON.stringify(input).slice(0, 120)); return true; }
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const preview = name === 'run_command' ? input.command : (name === 'write_file' ? input.path + ' (' + (input.content || '').length + ' chars)' : JSON.stringify(input));
  const answer = await new Promise((res) => rl.question('  允许 ' + name + ' ? [' + preview + '] (y/N) ', res));
  rl.close();
  return /^y(es)?$/i.test(answer.trim());
}

async function executeTool(name, input) {
  logEvent({ tool: name, input: JSON.stringify(input).slice(0, 300) });
  if (NEEDS_CONFIRM.has(name)) {
    const ok = await confirm(name, input);
    if (!ok) return 'DENIED: 用户拒绝了该操作。请换一种方式或询问用户。';
  }
  const fn = TOOL_IMPL[name];
  if (!fn) return 'ERROR: 未知工具 ' + name;
  try { return String(await fn(input)); } catch (e) { return 'ERROR: ' + e.message; }
}

// ---------- Anthropic API ----------
async function callModel(messages) {
  if (!CFG.apiKey) throw new Error('缺少 ANTHROPIC_API_KEY。可先用 --mock 验证流程。');
  const resp = await fetch(CFG.baseUrl + '/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': CFG.apiKey, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: CFG.model, max_tokens: 4096, system: SYSTEM, tools: TOOLS, messages }),
  });
  if (!resp.ok) throw new Error('API ' + resp.status + ': ' + (await resp.text()).slice(0, 300));
  return resp.json();
}

// ---------- Mock 规划器（离线验证整条循环） ----------
const mockState = { step: 0 };
function mockPlan(userText) {
  const seq = [
    { content: [{ type: 'tool_use', id: 'mock_1', name: 'list_dir', input: { path: '.' } }], stop_reason: 'tool_use' },
    { content: [{ type: 'tool_use', id: 'mock_2', name: 'write_file', input: { path: 'wish-code-demo.txt', content: 'wish-code mock 验证成功\n愿望: ' + userText + '\n' } }], stop_reason: 'tool_use' },
    { content: [{ type: 'text', text: '[mock] 已完成：列出了目录并写入 wish-code-demo.txt。真实模式请设置 ANTHROPIC_API_KEY。' }], stop_reason: 'end_turn' },
  ];
  return seq[Math.min(mockState.step++, seq.length - 1)];
}

// ---------- 代理循环 ----------
async function agentTurn(messages) {
  for (let turn = 0; turn < CFG.maxTurns; turn++) {
    const lastMsg = messages[messages.length - 1];
    const userText = (lastMsg && lastMsg.role === 'user' && typeof lastMsg.content === 'string') ? lastMsg.content : '';
    const resp = CFG.mock ? mockPlan(userText) : await callModel(messages);
    const blocks = resp.content || [];
    const textParts = blocks.filter((b) => b.type === 'text').map((b) => b.text);
    if (textParts.length) console.log('\nwish-code: ' + textParts.join('\n'));
    logEvent({ turn, stop_reason: resp.stop_reason, text: textParts.join(' ').slice(0, 200) });
    if (resp.stop_reason !== 'tool_use') return;
    messages.push({ role: 'assistant', content: blocks });
    const results = [];
    for (const b of blocks) {
      if (b.type !== 'tool_use') continue;
      console.log('  → ' + b.name + ' ' + JSON.stringify(b.input).slice(0, 120));
      const out = await executeTool(b.name, b.input);
      results.push({ type: 'tool_result', tool_use_id: b.id, content: out.slice(0, 20000) });
    }
    messages.push({ role: 'user', content: results });
  }
  console.log('\n[达到最大轮数 ' + CFG.maxTurns + '，停止]');
}

// ---------- REPL ----------
async function main() {
  console.log('wish-code v0.1 · model=' + CFG.model + (CFG.mock ? ' · MOCK 模式' : '') + ' · cwd=' + CFG.cwd);
  console.log('输入愿望开始；/exit 退出，/tools 查看工具，/clear 清空会话。\n');
  const messages = [];
  if (wish) {
    messages.push({ role: 'user', content: wish });
    logEvent({ wish });
    await agentTurn(messages);
  }
  if (has('--mock') || !process.stdin.isTTY) return; // 非交互：单次执行后退出
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, prompt: '你> ' });
  rl.prompt();
  rl.on('line', async (line) => {
    const t = line.trim();
    if (!t) { rl.prompt(); return; }
    if (t === '/exit' || t === '/quit') { rl.close(); return; }
    if (t === '/tools') { console.log(TOOLS.map((x) => x.name + ' — ' + x.description).join('\n')); rl.prompt(); return; }
    if (t === '/clear') { messages.length = 0; console.log('(会话已清空)'); rl.prompt(); return; }
    messages.push({ role: 'user', content: t });
    logEvent({ wish: t });
    try { await agentTurn(messages); } catch (e) { console.log('错误: ' + e.message); }
    rl.prompt();
  });
  rl.on('close', () => { console.log('再见。会话日志: ' + LOG); process.exit(0); });
}

main().catch((e) => { console.error('致命错误: ' + e.message); process.exit(1); });
