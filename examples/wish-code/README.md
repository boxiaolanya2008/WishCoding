# wish-code — Claude Code 同核 CLI Agent（示例产物）

> 这是对一句话愿望「做一个 Claude Code 同款的命令行编程助手」的执行产物（v0.1）。
> 注意：本目录是套件的**演示产物**，不属于工具包内容层；套件本体仍是纯 Markdown/JSON。

## 用法

```bash
# 真实模式（需要 ANTHROPIC_API_KEY）
node wish-code.js "帮我把 README 翻译成英文"

# 离线验证模式（无需密钥，脚本规划器走完整工具循环）
node wish-code.js --mock --yes "做个测试"

# 交互 REPL
node wish-code.js
```

常用参数：`--mock` 离线模式 · `--yes` 跳过确认 · `--model` 模型名 · `--max-turns` 轮数上限。

## 已实现（与 Claude Code 同核部分）

- 交互式 REPL + 单次执行两种形态
- Anthropic Messages API 接入（tool_use 代理循环，`ANTHROPIC_BASE_URL` 可指向兼容端点）
- 5 个工具：read_file / write_file / list_dir / search / run_command
- 审批门：写入与命令执行默认人工确认，拒绝后把 DENIED 回传给模型
- 灾难命令模式硬拒绝（rm -rf、format、Remove-Item -Recurse 等）
- 会话日志 `.wishcode/session.jsonl`（工具调用、轮次、停止原因）
- 系统提示词含"先读后写、最小变更、如实报告"准则（对应套件 AGENTS.md 原则）

## 已验证

- mock 模式端到端循环：list_dir → write_file → 总结，文件真实落盘 ✅
- 审批拒绝路径：输入 n 后文件未被写入（时间戳未变）✅
- 会话日志逐轮记录 ✅

## 与 Claude Code 的差距（下一步优化清单）

| # | 差距 | 优先级 |
|---|---|---|
| 1 | 无流式输出（Claude Code 逐 token 渲染） | 高 |
| 2 | 无上下文管理：不会自动读仓库文件建立上下文，无 CLAUDE.md/AGENTS.md 加载 | 高 |
| 3 | 无 edit（差异编辑）工具，只有整文件 write | 高 |
| 4 | 无 glob/grep 专用工具与文件状态跟踪（读后才能改） | 中 |
| 5 | 无会话持久化恢复（--continue/--resume） | 中 |
| 6 | 无 MCP、无子代理、无 plan mode、无 TODO 列表 | 中 |
| 7 | 无权限规则系统（allow/deny 规则持久化） | 低 |

一句话结论：**一句话愿望目前做不到 Claude Code 同款**——v0.1 验证了同核循环能跑通，
上表就是"一直优化"的路线。每完成一项，用 mock 循环回归验证。
