# Product Wish Skill Chain

Map each work item to the skill that owns its decisions. Load only skills relevant to the product, but load every file in each selected skill directory.

| Phase | Skill | Handoff evidence |
|---|---|---|
| Understand repository | `project-architecture-navigator` | module map, source-of-truth paths, commands |
| Specify product wish | `ai-coding-engineer` + `references/wish-to-product-spec.md` | capability table, assumptions, contracts, acceptance checks |
| Design agent behavior | `agent-workflow-designer` | states, tool contracts, approval and recovery paths |
| Change APIs or persistence | `api-and-data-contract-engineer` | compatibility assessment, migration/contract evidence |
| Build UI | `ui-platform-conventions` | platform and accessibility checks |
| Review security | `security-and-permissions-reviewer` | threat findings and permission boundaries |
| Implement | `ai-coding-engineer` | focused diffs and regression checks |
| Build and test | `build-test-release-operator` | actual commands and results |
| Audit complete entity | `complete-entity-auditor` | pass/fail per required dimension, evidence, remaining gaps |
| Publish, package, or release | `build-test-release-operator` | release gate and explicit authorization state |

## Handoff protocol

Every handoff names the durable spec path, the exact work items owned by the next skill, dependencies, acceptance checks, and current evidence. The receiving skill reads its full directory before acting. Return findings to the durable spec so the next session can resume without reconstructing decisions.

## Iteration loop

For each incomplete in-scope item: implement → run its acceptance check → record evidence → update remaining gaps. A failed check returns to implementation or specification if the requirement itself is inconsistent. After all item checks pass, run the independent complete-entity audit.