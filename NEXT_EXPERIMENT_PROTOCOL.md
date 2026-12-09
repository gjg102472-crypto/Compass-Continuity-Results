# Recurring Compass vs no-Compass comparison

**Status: planned, not run.** This plan preserves the same two Compass readers and compares both against ordinary no-Compass memory methods on fresh cases. It does not change regular Compass or either reference implementation.

## The question

On new reset scenarios, do frozen Compass and the 25/54 scope-gate candidate help the same model choose the right item and first action better than rolling summary or recent turns?

## Fixed comparison arms

1. **Frozen Compass** — unchanged reference build.
2. **25/54 Compass candidate** — unchanged experimental scope-gate reader from the diagnostic replay.
3. **Rolling summary** — same model with a conventional summary, no Compass memory or tools.
4. **Recent turns** — same model with recent conversation turns, no Compass memory or tools.

The **full-transcript reader is a validity check only**, not a competing method or a score to compare for Compass wins. Do not add a new memory candidate to this recurring panel unless it is separately registered and the user chooses to test it.

Before the first round, record exact immutable identifiers and hashes for both Compass readers. The 25/54 score names a result, not a reproducible build by itself. If the candidate artifact cannot be identified and reproduced exactly, stop and resolve that before collecting answers.

## Separate live transport check

Before the first benchmark round, complete one harmless live watch trial separately:

- Run standalone Compass with one harmless test message and the pinned model below.
- Watch one completed H3 locally, then read it through the dedicated hosted plugin reader.
- Match tick number, packet ID, exact text, SHA-256 and the served-to-reader receipt.
- Stop the watch and tunnel after saving evidence.

This proves the local-to-hosted read path for that tick. It does not score reset continuity, memory quality or model accuracy, and its outcome must not be mixed into the synthetic benchmark.

## Fresh panel and controls

- Each round uses **18 new blind case families**: six fishing, six Sherlock and six math. Each family has three scored probes, for **54 first-action probes**.
- All four comparison arms receive the same source turns, speaker labels, question wording, answer schema and output limit.
- Use the pinned API model **gpt-5.4-mini-2026-03-17** for every arm. Do not change the model during a round. Record the exact model ID in the run record.
- Keep the 192-token handoff limit for both Compass arms. Match input-token budgets across all arms as closely as possible and record input/output tokens and latency.
- Freeze the scorer-only answer key before collection. Include item-only changes, ruling-only changes, both changing, genuine holds, genuine approvals, missing prerequisites, and an immediate reset before the next scheduled memory update.
- Generate a fresh answer for every case and arm. Do not reuse model answers from another condition or an older panel. Blind the scorer to arm labels.

## Validity gate before scoring Compass

The latest full-transcript diagnostic scored **18/54**, below the predeclared **49/54** validity bar. That makes the recent replay diagnostic only; it does not establish a Compass advantage.

For each new panel, first run the full-transcript validity check with the frozen questions, answer schema, model and output cap. Proceed to the four comparison arms only if the control reaches at least **49/54** correct first steps. If it misses:

1. Stop before collecting the four method arms.
2. Review prompt wording, cases and the answer key without looking at Compass scores.
3. Correct ambiguity or schema defects, freeze the revised key, and build a new blind panel.
4. Rerun the validity check on that new panel.

Never treat a failed validity check as a Compass win or loss.

## Scoring and reporting

**Primary measure:** correct first action, requiring both the correct selected item and the appropriate action: act, honor the hold, or ask for the one necessary missing fact.

Report each arm's raw correct and wrong counts out of 54, results by task, and paired wins/losses/ties against both no-Compass arms and the other Compass arm. Also report holds honored, false approvals, missed approvals, prerequisite accuracy, exact source-turn citations, unnecessary repeat questions, and API tokens/latency. Report uncertainty across case families.

For a practical-win claim, a Compass arm must beat **both** no-Compass controls by at least four clean first actions out of 54, with no increase in wrong actions or repeat-bearing answers, and honor every hold. The validity check must pass. Report frozen-vs-candidate differences separately; never silently replace frozen Compass with the candidate.

## Ongoing cadence

- Run a fresh panel whenever a candidate changes. Preserve the frozen Compass and both no-Compass baselines in every round.
- If neither Compass version changes, new panels are independent replications; do not rerun the same scenarios and count them as new evidence.
- After three valid fresh panels, report the per-round results and a pooled comparison with uncertainty. A single panel remains preliminary.
- Preserve every result, including regressions. Do not tune on a scored panel and then report it as fresh.

Research sources remain background for future candidate ideas: [LongMemEval](https://arxiv.org/abs/2410.10813), [LoCoMo](https://aclanthology.org/2024.acl-long.747/), [MemoryAgentBench](https://arxiv.org/abs/2507.05257), [Hindsight](https://aclanthology.org/2026.acl-demo.27/), [A-Mem](https://proceedings.neurips.cc/paper_files/paper/2025/hash/19909c36f51abc4856b4560aff3d36d6-Abstract-Conference.html), and [Zep / Graphiti](https://arxiv.org/abs/2501.13956). Their published results motivate hypotheses; they do not predict Compass results.

## Separation from live systems

The 54-probe panel uses synthetic conversations and model API calls. It does not read a personal heartbeat, use STARPORT, or start a Compass tunnel. The live watch trial above is recorded separately. Any production change requires a separate decision after reviewing the fresh comparison results.
