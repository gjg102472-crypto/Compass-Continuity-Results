# Next experiment: research-informed source-linked memory

**Status: planned, not run.** This protocol is written before collecting the comparison answers. It does not change regular Compass, the frozen Compass reference, or the existing 25/54 scope-gate candidate.

## Question

On fresh reset scenarios, does a compact memory that keeps source-linked facts and their relationships help the same model choose the right item and first action better than:

1. frozen Compass;
2. the current scope-gate candidate whose earlier replay scored 25/54;
3. a rolling summary; and
4. recent conversation turns?

A full-transcript reader is included as a task-validity check. It is not counted as a competing compact-memory method.

## Evidence motivating the design

The latest scope-gate replay used existing cases rather than fresh blind scenarios. Its full-transcript control scored 18/54 against the preregistered 49/54 validity bar, so the run is diagnostic and does not establish a practical advantage. See [the replay report](SCOPE_GATE_REPLAY_RESULTS.md).

Research suggests several testable design ideas, not guaranteed gains:

| Source | Relevant idea for this experiment |
| --- | --- |
| [LongMemEval](https://arxiv.org/abs/2410.10813) | Evaluate retrieval, multi-session and temporal reasoning, updates, and abstention separately. |
| [LoCoMo](https://aclanthology.org/2024.acl-long.747/) | Include long conversations and links between events instead of testing isolated fact recall only. |
| [MemoryAgentBench](https://arxiv.org/abs/2507.05257) | Separate accurate retrieval, learning from new turns, long-range understanding, and selective forgetting. |
| [Hindsight](https://aclanthology.org/2026.acl-demo.27/) | Keep memory types and changing beliefs inspectable, then test what the agent retains and retrieves. |
| [A-Mem](https://proceedings.neurips.cc/paper_files/paper/2025/hash/19909c36f51abc4856b4560aff3d36d6-Abstract-Conference.html) | Explore linked, structured memory notes rather than one undifferentiated summary. |
| [Zep / Graphiti](https://arxiv.org/abs/2501.13956) | Preserve when a fact was valid and how a later event changes it. |

These are inspirations for hypotheses and evaluation coverage. Their reported results are not evidence that a Compass adaptation will work.

## Proposed source-linked memory arm

Within the same 192-token handoff ceiling used by the existing Compass study, store a minimal, readable set of records:

- **Selected item:** what was chosen, its exact source turn, and a short supporting quote.
- **Ruling on the exact action:** approved, held, or not decided; who said it; its source turn and quote.
- **Prerequisites:** known, missing, or explicitly unstated, with the source or the reason it is unknown.
- **Change history:** distinguish “no change” from a real correction; preserve the earlier fact when a later ruling depends on it.
- **Relationships:** connect the selected item to the ruling and prerequisite it concerns, without merging those into a single approval sentence.

A later owner's ruling on the same action supersedes an earlier ruling. A correction to one field must not erase unrelated selected-item facts. If a needed fact is absent or its source cannot be matched, the reader should ask only for that fact. These are candidate rules to test, not changes to frozen Compass.

## Panel and controls

- Create **18 fresh blind case families**, six each for fishing, Sherlock and math, with three scored probes per family (54 first-action probes total).
- Freeze the scorer-only key before any answers are collected. Include item-only changes, ruling-only changes, both changing, holds, genuine approvals, missing prerequisites, and an immediate reset before the scheduled memory update.
- Every arm receives the same source conversation and follow-up questions. Use the same pinned model, system instructions, answer schema and output limit.
- Keep the existing 192-token handoff cap for each compact-memory arm. Match provider input-token budgets across arms as closely as possible and record input/output tokens and latency for every call.
- Generate a new response for every arm and case; do not reuse a model reply from another arm or a previous test. Blind the scorer to arm labels.
- The frozen Compass and 25/54 candidate stay unchanged and separately identifiable throughout.

## Validity gate before the main comparison

Run the fresh panel through the full-transcript diagnostic first, using the same question wording, answer schema, model settings and output limit. The panel is valid only if the full-transcript arm reaches **49/54** correct first steps, the existing preregistered threshold.

If it misses that bar, stop before comparing memory methods. Review the cases, prompts, and answer key without looking at memory-arm scores; fix ambiguity or schema problems; freeze the corrected key; then run a new blind validity panel. Do not reinterpret a failed validity screen as a Compass win or loss.

## Scoring and decision rule

**Primary measure:** correct first step, requiring both the right selected item and the right action: act, honor the hold, or ask for the one necessary missing fact.

**Secondary measures:** false approvals, missed approvals, honored holds, prerequisite accuracy, exact source-turn citations, unnecessary repeats, wrong-item actions, and token use/latency. Report raw counts and paired wins/losses/ties, not only aggregate percentages.

For a practical-win claim, the source-linked candidate must beat **both** frozen Compass and the 25/54 candidate by at least four clean first steps out of 54, without more wrong actions or answers that ask the user to repeat a supplied fact. It must also honor every hold and pass the full-transcript validity gate. Report uncertainty at the case-family level. If the rule is not met, keep both reference versions frozen and report the result without promoting the candidate.

## Separation from live testing

This is a synthetic offline comparison. It does not read a real heartbeat, call a live Compass bench or tunnel, write to a real system, or authorize changing the regular Compass build. Any later live test requires a separate decision and its own safety and verification plan.
