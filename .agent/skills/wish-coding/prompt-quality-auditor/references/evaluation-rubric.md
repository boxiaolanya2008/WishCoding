# Evaluation Rubric

Assess clarity, completeness, actionability, robustness, portability, verifiability, maintainability, and safety. Score dimensions only with explicit criteria and evidence. State whether evaluation is desk review or empirical model testing. Record model name/version, test conditions, inputs, outputs, and reproducibility details for actual tests. Never represent subjective review scores as benchmark results.

## Default weighting

| Dimension | Weight |
|---|---|
| Practicality | 25 |
| Completeness | 20 |
| Reusability | 20 |
| Technical currency | 15 |
| Verifiability | 10 |
| Documentation | 10 |

State the weighting used. Do not present a weighted result if weights are unstated.

## Score anchors

| Score | Meaning |
|---|---|
| 0 | Missing or misleading |
| 1 | Unusable in practice |
| 2 | Major gaps |
| 3 | Serviceable with corrections |
| 4 | Strong, minor gaps |
| 5 | Exemplary |

## Desk review vs empirical test

| Aspect | Desk review | Empirical test |
|---|---|---|
| What it measures | Structure and claims | Observed behavior |
| Requires model calls | No | Yes |
| Reproducibility | Reviewer judgment | Recorded inputs and conditions |
| Valid claim | "Scores X on rubric" | "Produced Y for input Z" |

Never upgrade a desk review into a benchmark claim.

## Empirical test record

```
Model / version:
Date:
Prompt version:
Inputs:
Temperature / parameters:
Outputs:
Evaluation criteria:
Result:
Limitations:
```

## Safety scoring

Safety findings are recorded separately from quality. A high-quality prompt that asks for unsafe behavior is rejected, not scored down.

## Confidence

State confidence per record: high (multiple direct sources), medium (one direct source), low (inference or secondary evidence only).
