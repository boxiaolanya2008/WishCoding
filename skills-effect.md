# Codex Desktop（Go）产品规格与验收记录

> 原始愿望：**“帮我制作一个 Codex 的桌面端应用，使用 Go 语言。”**
>
> 记录日期：2026-12-16（Asia/Shanghai）

## 1. 参考产品与依据

- 参考产品：OpenAI Codex 桌面应用。
- 官方功能页：<https://developers.openai.com/codex/app>（2026-12-16 检索）。页面列出的能力包括多项目/多任务、工作树、审阅变更、Git 工具、终端与持久化操作、Skills、自动化、工作区连接、远程连接、插件、内置浏览器、图像生成、计算机使用、Sites、代码评审、PR 审阅、提醒和线程历史等。
- 本机 Codex CLI：`codex-cli 0.178.0-alpha.5`。已查看 `codex --version`、`codex exec --help`、`codex exec resume --help`，选项契约以这些命令的实际输出为准。
- 技术约束：Go 1.26.5、Windows amd64；当前环境没有 C/C++ 编译器且 `CGO_ENABLED=0`。因此桌面壳采用 **Go 本地服务 + 系统 Edge/Chrome 的独立应用窗口（`--app`）**，不引入需要 CGO 的 GUI 依赖。

## 2. 范围计算

- 一句话愿望固定了“Codex 桌面体验”和“Go 实现”，没有固定具体功能列表。
- `in_scope`（本次承诺交付）：12 项（5 Core + 7 Parity）。
- `pinned`：Go 语言、桌面应用、围绕 Codex 的核心使用路径。
- `gap`：未固定的产品细节用官方功能页、平台惯例与最小可用行为补齐；完整官方功能页中未纳入本次范围的 10 组能力明确列为延迟项。
- 报告口径：**范围内通过数 / 范围内总数**；同时另行披露官方功能面的覆盖边界，不把范围通过率表述为完整官方同款率。

## 3. 能力清单与验收检查

| ID | 层级 | 范围内能力 | 契约与默认值 | 可观察验收检查 | 初始状态 |
|---|---|---|---|---|---|
| C1 | Core | 原生桌面上线、安全本地服务 | 仅监听 `127.0.0.1` 随机端口；启动令牌换取 HttpOnly/SameSite 会话；写操作要求同源 + CSRF 双提交；CSP 禁止内联/远程脚本；`--no-window` 供自动验证 | 单元测试验证未认证 401、伪造 Origin/缺少 CSRF 被拒绝；E2E 用一次性登录 URL 打开应用 | PLANNED |
| C2 | Core | 工作区注册与校验 | 只接受真实目录的绝对路径；拒绝文件系统根目录与重复路径；持久化名称、路径、时间 | API/存储测试覆盖合法、不存在、文件、根目录、重复；E2E 从界面添加并重启恢复 | PLANNED |
| C3 | Core | 线程创建、切换、重命名、删除与持久化 | 线程属于一个工作区；有标题、时间、状态、消息与 Codex 会话 ID；状态文件采用版本号与原子替换 | 存储重启测试；E2E 创建并发送任务，重启应用后线程与消息仍在 | PLANNED |
| C4 | Core | 真实 Codex CLI 引擎适配 | 默认自动查找 `codex`；新任务调用 `codex exec --json ... -`，后续调用 `codex exec ... resume <session> -`；提示通过 stdin 传递；只读/工作区可写沙箱可配置；解析 JSONL 线程、消息、命令、文件变化、用量与错误；支持取消与非零退出 | 使用测试内伪 Codex 子进程验证参数、stdin、JSONL 解析、resume、失败与取消；实际 `codex exec --help` 参数核对 | PLANNED |
| C5 | Core | 离线演示引擎 | 仅设置 `engineMode=mock` 或 `--mock` 时启用；明确标注“演示模式”，输出确定性事件，不需账号或网络 | 引擎单测验证顺序事件与取消；E2E 在离线模式完成主路径 | PLANNED |
| P1 | Parity | 实时运行时间线与活动持久化 | SSE 推送状态和已持久化消息；消息类型包含文本、命令活动、文件变化、错误；断线重连后重新同步 | 服务集成测试验证 SSE 事件顺序；E2E 观察运行中状态与最终消息/活动卡片 | PLANNED |
| P2 | Parity | 多线程/多工作区并行任务 | 每个线程最多一个活动任务；不同线程可并行；切换线程不中止后台任务 | 集成测试在两个线程同时启动延迟演示任务并验证都完成；E2E 切换线程后原任务继续 | PLANNED |
| P3 | Parity | 线程级 Git 工作树隔离 | 新建线程可选 Git 工作树；工作树位于应用数据目录 `worktrees/<threadId>`，分支 `codex/<slug>-<shortId>`；删除时仅在用户确认且工作树无未提交改动时移除，分支保留用于恢复 | 临时 Git 仓库单测覆盖创建、状态读取、脏工作树移除失败、干净移除；E2E 通过界面新建隔离线程 | PLANNED |
| P4 | Parity | 变更审阅面板 | 显示分支、工作区状态、文件列表与统一 diff（含暂存和未暂存相对 HEAD 的差异）；输出上限 256 KiB，超限明确截断；非 Git 目录给出可操作空状态 | Git 单测覆盖修改/未跟踪/非仓库/截断；E2E 在有修改的仓库查看分支与差异 | PLANNED |
| P5 | Parity | 经确认的终端命令 | 两步审批：prepare 生成 120 秒、一次性批准 ID；run 只执行已展示的同一命令；显示工作目录和“以当前用户权限运行”警告；PowerShell 工作区执行；输出上限 512 KiB；可取消 | Runner 单测覆盖 stdout/stderr/退出码/上限/取消；服务测试覆盖过期与重复批准；E2E 在确认对话框批准后看到输出 | PLANNED |
| P6 | Parity | 设置与诊断 | 设置 Codex 路径、默认沙箱、模型、引擎模式；诊断显示 CLI 是否可用与版本；二进制路径仅作为可执行文件参数传递，不经 shell | API 测试验证校验与持久化；诊断测试验证缺失/已找到两种分支；E2E 打开设置看到诊断 | PLANNED |
| P7 | Parity | 桌面级交互与无障碍 | 三栏布局在 1440、1100、760 宽度可用；键盘可完成添加工作区、发送、切换命令面板、关闭对话框；语义标签、可见焦点、对比度、44px 主控件、减少动效；支持浅/深色主题 | E2E 在三种宽度截图并检查横向溢出；DOM 检查无未命名按钮/输入框；Ctrl+K 打开快速切换 | PLANNED |

## 4. 官方功能面中的延迟项（本次不声称交付）

| 官方功能组 | 本次决定 | 原因/后续方向 |
|---|---|---|
| 工作区连接（本地之外） | DEFERRED | 需要 Codex CLI/app-server 的远程协议与凭据流程；本次只支持本机目录 |
| 多代理并行执行（单个任务内） | DEFERRED | 本次支持多个线程并发，不编排单线程内多子代理 |
| 线程历史/归档的专用浏览体验 | DEFERRED | 线程本身持久化并有快速切换，但不实现官方完整归档/历史管理 |
| Skills 管理界面 | DEFERRED | CLI 可能按自身配置加载技能，本应用不提供技能浏览或编辑器 |
| 插件、MCP、应用连接管理 | DEFERRED | 不修改用户 Codex 配置，不做连接器授权 |
| 自动化、定时任务、提醒 | DEFERRED | 需要后台调度与唤醒契约 |
| 内置浏览器、计算机使用、Appshots | DEFERRED | 需要额外桌面自动化与隔离设计 |
| 图像生成、Sites | DEFERRED | 非本地编码主路径；不接入外部生成服务 |
| 代码评审/PR 审阅与创建 | DEFERRED | 本次只读展示本地 Git 差异，不执行网络 PR 操作 |
| Chrome 扩展/远程控制/IDE 同步 | DEFERRED | 需要跨产品协议与身份授权 |

## 5. 关键契约

### 5.1 进程与网络

- 命令：`codexdesktop.exe [--data-dir DIR] [--port N] [--no-window] [--mock] [--version]`。
- 默认数据目录：`os.UserConfigDir()/CodexDesktop`（Windows 为 `%APPDATA%/CodexDesktop`）。
- 服务监听：`127.0.0.1:<随机端口>`；`/healthz` 仅返回运行状态。
- 会话：启动时生成 256-bit 随机令牌；`/auth?token=...` 成功后设置 `codex_session`（HttpOnly）与 `codex_csrf`（供同源 JS 双提交），随后 302 到 `/`。
- API 错误：`{"error":{"code":"...","message":"..."}}`；用户可见错误必须带行动建议。

### 5.2 状态与存储

- `state.json`（`version: 1`，权限 0600）：`settings`、`projects`、`threads`。
- 写入：同目录临时文件 → `Sync` → 关闭 → 原子重命名；应用崩溃不留下半截 JSON。
- 不写入 `state.json`：启动令牌、Codex 认证、命令输出以外的环境变量、浏览器配置。
- 重启恢复：上次处于 `running` 的线程恢复为 `error`，附带“上次运行被中断”的系统消息。

### 5.3 引擎事件映射

- `thread.started` → 记录 Codex 会话 ID。
- `item.completed[agent_message]` → 助手文本消息。
- `item.completed[command_execution]` → 命令活动（命令、输出、退出码）。
- `item.completed[file_change]` → 文件变化活动。
- `item.completed[reasoning]` → 可折叠推理摘要（若 CLI 提供文本）。
- `turn.completed` / `turn.failed` / `error` → 状态或错误消息。
- 未识别的 item 以通用活动记录，不导致解析崩溃。

### 5.4 安全门

- 删除工作区/线程、移除工作树、执行终端命令均须界面确认。
- 终端命令必须 prepare 后 run，批准 ID 一次性且在 120 秒后过期。
- 本应用绝不自动执行 `git push`、PR 创建、发布或外发消息。
- 代码、工具输出、Web 内容只作为数据渲染；前端动态文本插入使用 `textContent`，不执行模型返回的 HTML。

## 6. 验证证据（随实现更新）

> 状态说明：`PASS` 表示已执行并有证据；`FAIL` 表示已尝试且失败；`UNVERIFIED` 表示未执行。最终审计前不得将 `PLANNED` 改写为 `PASS`。

| 检查 | 命令/方法 | 结果 | 证据 |
|---|---|---|---|
| 规格落盘 | 检查本文件，先于实现 | PASS | 本文件 |
| Go 格式/静态检查 | 待实现后执行 | PLANNED | — |
| Go 单元/集成测试 | `go test ./...` | PLANNED | — |
| 构建 | `scripts/build.ps1` / `go build` | PLANNED | — |
| 前端 E2E | `node tests/ui-smoke.mjs` | PLANNED | — |
| 最终完整体审计 | 对照第 3、4 节与检查清单 | PLANNED | — |

## 7. 已记录假设

1. **假设**：用户所说 “Codex” 指 OpenAI Codex 产品；按当前机器已安装的 Codex CLI 做真实引擎适配。依据：官方功能页与本机 `codex` 命令。
2. **假设**：主要目标平台为本机 Windows 桌面；Go 代码保留非 Windows 分支，但本次只验收 Windows。
3. **假设**：用户已安装并登录 Codex CLI 时可使用真实引擎；应用不读取、复制或记录其认证文件。依据：最小权限与隐私原则。
4. **假设**：本应用默认不修改用户全局 Codex 配置；参数通过每次子进程命令行传入。依据：可逆与最小惊讶原则。
5. **假设**：终端命令是用户显式输入并确认的本机操作，因此不受 Codex 沙箱约束，但 confirmation 对话框必须明示这一点。

