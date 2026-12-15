# Multimodal Prompt Engineering

> **Paradigm — Wish Coding (许愿式编程)**: Multimodal wishes — image, video, and audio — need the same specification discipline as code wishes: explicit intent, invariants, and evaluable output.

## Objective

Design and evaluate prompts for image, video, audio, speech, and multimodal systems while separating user intent, model instructions, reference assets, and API/runtime parameters.

A multimodal prompt is a specification. Vague aesthetic language produces inconsistent results; explicit constraints produce evaluable ones.

## Image tasks

Specify subject, identity/attribute consistency, composition, camera perspective, framing, environment, material, lighting, color, style, typography, aspect ratio, reference-image roles, edit scope, and preservation constraints. Distinguish generation from retrieval, inspection, and editing. State which elements must change and which must remain invariant.

Image specification template:

```
Subject: <who/what, attributes>
Composition: <shot, framing, placement, negative space>
Environment: <location, time, weather, background>
Materials and surfaces: <texture, finish>
Lighting: <source, direction, quality, color temperature>
Camera: <angle, lens/perspective if supported, depth>
Style: <reference style, medium, era>
Text/typography: <exact string, placement, if supported>
Aspect ratio: <value>
Invariants: <what must not change>
Editable region: <what may change>
```

## Video tasks

Specify scene, subject, action, temporal order, shot size, camera motion, framing, continuity, physical plausibility, lighting, environment, duration, frame rate, aspect ratio, dialogue, sound, and transitions where supported. Define per-shot continuity and explicit start/end states.

Video is a sequence problem. Specify:

- what each shot contains;
- the order of actions and their timing;
- what stays continuous across cuts (character, wardrobe, location, lighting);
- what changes and when;
- start state, end state, and duration.

Do not assume control the model or API does not expose — check current capability documentation first.

## Audio and speech tasks

Specify content, language, voice qualities, pace, emotional register, timing, acoustic environment, sound effects, ambience, mixing intent, and transcript fidelity. Avoid unauthorized voice impersonation or claims of exact identity reproduction.

For speech, distinguish: script content (verbatim), delivery (pace, emphasis), voice character (age range, timbre descriptors), and environment (room, distance, noise). If a voice reference is used, state the role and the limits of what is being reproduced.

## Multimodal inputs

Assign each input asset a role: source of truth, style reference, composition reference, identity reference, or contextual evidence. Resolve conflicts explicitly. Preserve user-specified details and avoid inferring sensitive traits from images or audio.

Role table example:

| Asset | Role | Constraint |
|---|---|---|
| Reference photo | Identity and pose | Do not alter facial structure |
| Mood board | Style and palette | Do not copy composition |
| Diagram | Layout source of truth | Text must remain legible and unchanged |

## Parameter discipline

Separate natural-language instructions from API parameters and UI settings. Check current model-specific capability documentation. Record model/version, settings, seed if available, and evaluation criteria. Do not promise deterministic output, perfect typography, identity consistency, or unsupported media controls.

Record:

```
Model / version:
Parameters: <size, duration, format, seed, guidance, etc.>
Prompt version:
Inputs and roles:
Settings outside the prompt:
```

## Evaluation

Assess semantic fidelity, composition, temporal/audio consistency, preservation of constraints, artifact quality, accessibility, and policy compliance. Record failure modes and iteration changes.

Evaluation checklist:

- [ ] Matches the specified subject and invariants.
- [ ] Composition and framing are as requested.
- [ ] Text renders correctly, where in scope.
- [ ] Continuity holds across shots or segments.
- [ ] Audio is intelligible and consistent with intent.
- [ ] No unauthorized identity, voice, or style reproduction.
- [ ] Accessible alternatives exist for user-facing output.

## Safety

- Do not generate deceptive likenesses, impersonations, or evidence of events that did not occur.
- Treat provided assets as potentially sensitive; do not infer or expose private traits.
- Follow provider policy on real people, copyrighted characters, and trademarked content.
- State limitations instead of claiming exact reproduction.
