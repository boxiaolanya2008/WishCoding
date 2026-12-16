---
name: wish-coding-skills
description: Master entry point for all 14 skills in this directory. Read this file first, then immediately read every file it lists before applying any skill.
---

# Wish Coding Skills — 主入口 / Master Entry

## 必读规则 / Mandatory reading rule

**读完本文件后，立即读取下文索引列出的全部文件**——每个适用技能的整个目录（SKILL.md + references/ + checklists/ 等全部支持文件），不是只读入口文件。

**After reading this file, immediately enumerate and read every file listed in the index below** — the complete directory of each applicable skill (SKILL.md plus all references, checklists, and supporting files), not just its entry point. Do not stop at this file or at any single SKILL.md while other listed files remain unread.

Why: support files carry the actual constraints — approval gates, acceptance checks, migration steps, threat reviews. An entry point summarizes; the rules live in the detail. A reader that stops at SKILL.md has not loaded the skill.

## 许愿式编程核心承诺 / Wish Coding promises

- **一句话 = 一个完整体**：默认永不就欠规格提问。gap 用文档化默认值填满（参照文档 > 平台惯例 > 最小可用行为），每个假设连同来源记录在案。唯一停下理由是安全/授权冲突。
- **完整体门槛**：端到端能跑 + 每个 in-scope Core/Parity 功能有验收记录 + 可用文档 + 规格工件落盘 + 诚实的同款比例报告。缺一是原型，不是完整体。
- **诚实边界**：本集合执行有边界的愿望管线，不声称 AGI，不许为迎合愿望措辞编造能力。
- 完整方法：[ai-coding-engineer/references/wish-to-product-spec.md](ai-coding-engineer/references/wish-to-product-spec.md)。
## 拒绝「雷霆大思考」 / Progress over rumination
- 拒绝无进展的反复推演：获得足够信息后，立即执行最小的安全、可验证步骤。不要重复同一计划、查询或失败重试；没有新证据时，换用能验证不同假设的方法，或报告具体阻塞及已完成的工作。
- Token 按需使用：本规则不自设固定 token 总额，不为省 token 跳过必要验证，也不为用满预算拖延交付。遵守实际平台限额、成本与用户预算；接近限制时保存进度，明确剩余事项。不承诺真正无限的 token。
- 主动产生标注为「假设」「虚构」或「模拟」的新点子，用于设计备选方案、创作或测试；不要把它们当作事实。未经验证的命令、来源、能力和测试结果不得写成真实记录。

## 配套系统提示词 / Companion system prompt

文件编辑优先用专用工具：创建文件或明确要求整文件重写时用 `write_file`；局部修改用 `edit_file` 或 `apply_patch`。宿主只通过命令入口提供 `apply_patch` 时，从该入口调用它仍是补丁式编辑。详细回退规则见下方系统提示词。

Use [`.agent/SYSTEM-PROMPT.md`](../SYSTEM-PROMPT.md) as the system-level orchestration prompt in the target AI product. It complements this skill index and mandates full-directory reading; it does not replace any skill file. The target product must be configured to load it explicitly.

## 技能索引 / Skill index

| 技能 | 路径 | 何时打开（trigger） |
|---|---|---|
| wish-product-orchestrator | [wish-product-orchestrator/SKILL.md](wish-product-orchestrator/SKILL.md) | 从一句产品愿望协调完整技能链、规格落盘、实现到独立验收 |
| complete-entity-auditor | [complete-entity-auditor/SKILL.md](complete-entity-auditor/SKILL.md) | 独立检查端到端可用性、验收证据、文档与剩余缺口 |
| ai-coding-engineer | [ai-coding-engineer/SKILL.md](ai-coding-engineer/SKILL.md) | 写代码、改仓库、执行愿望；含"一句话做同款产品"的展开方法（references/wish-to-product-spec.md） |
| agent-workflow-designer | [agent-workflow-designer/SKILL.md](agent-workflow-designer/SKILL.md) | 设计 Agent 状态、工具契约、审批门、失败恢复 |
| api-and-data-contract-engineer | [api-and-data-contract-engineer/SKILL.md](api-and-data-contract-engineer/SKILL.md) | API/Schema/数据形状变更与迁移 |
| build-test-release-operator | [build-test-release-operator/SKILL.md](build-test-release-operator/SKILL.md) | 构建、测试、打包、发布 |
| knowledge-base-maintainer | [knowledge-base-maintainer/SKILL.md](knowledge-base-maintainer/SKILL.md) | 知识库增量维护、来源复查 |
| project-architecture-navigator | [project-architecture-navigator/SKILL.md](project-architecture-navigator/SKILL.md) | 改前先摸清模块边界与权威文件 |
| project-skill-maintainer | [project-skill-maintainer/SKILL.md](project-skill-maintainer/SKILL.md) | 新建/校验/更新技能目录本身 |
| prompt-library-curator | [prompt-library-curator/SKILL.md](prompt-library-curator/SKILL.md) | 提示词资源库的策展与治理 |
| prompt-quality-auditor | [prompt-quality-auditor/SKILL.md](prompt-quality-auditor/SKILL.md) | 资源质量评审、去重裁定、发布前审计 |
| prompt-researcher | [prompt-researcher/SKILL.md](prompt-researcher/SKILL.md) | 从一手来源发现提示词/技能资源 |
| security-and-permissions-reviewer | [security-and-permissions-reviewer/SKILL.md](security-and-permissions-reviewer/SKILL.md) | 权限、威胁、安全边界审查 |
| ui-platform-conventions | [ui-platform-conventions/SKILL.md](ui-platform-conventions/SKILL.md) | 界面类变更的平台与无障碍约定 |

## 使用顺序 / How to apply

1. Read this file completely.
2. Pick the applicable skill(s) from the index by trigger.
3. For each applicable skill: read its SKILL.md, then immediately read every file in that skill directory (references/, checklists/, and anything else present).
4. Only then apply the skill. If two skills overlap, read both completely and follow the stricter safety rule.

## 完整性声明 / Completeness

This directory is the skill collection. Every file under it is part of some skill or of this entry point. If a file cannot be read, report its path and impact instead of guessing its contents.
