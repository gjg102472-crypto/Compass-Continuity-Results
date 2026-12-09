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

## Candidate queue: work only on the 25/54 branch

The frozen Compass stays unchanged. Each item below is a separate research candidate branched from the 25/54 scope-gate candidate; preserve the 25/54 artifact and compare every candidate back to it. Keep the list order unless results show a higher-priority failure.

1. **Preserve action-critical evidence under the 192-token cap.** Inspiration: explicit, inspectable memory and source-linked events. Retain the owner’s exact source turn for the selected item, requested action and destination, latest approval or hold, and any prerequisite. The 25/54 run omitted two math approval sources. Synthetic checks: natural approval wording (including “you may post”), selected-item changes, missing prerequisites, and owner holds; check packet coverage, citations, and token limit.
2. **Track rulings as ordered events.** Inspiration: temporal memory such as Graphiti. Keep each owner ruling with its source turn and scope, and derive current state from the latest valid event. Test approval → hold, hold → lift, item-only correction, assistant suggestion, and different destinations.
3. **Bind decisions to their dependencies.** Keep the chosen item, permission, destination, and prerequisite together so a valid approval cannot be detached from the thing it approves. Test one-at-a-time changes to each field, including “publication approved, draft still open.”
4. **Make unknowns explicit and ask only for the missing fact.** Preserve “unknown” and why it is unknown; never infer an absent prerequisite. Test missing vs stated prerequisites and verify the agent does not ask again for supplied facts.
5. **Strengthen source verification.** Require the exact source turn ID and a supporting quote, while ensuring valid natural-language approvals are not rejected. Test both false citations and legitimate phrasings.
6. **Try tiered retrieval only if the simpler fixes fail.** Inspiration: MemGPT’s separation of working context and stored context. Rank action dependencies and current rulings above background detail, then measure what was displaced. Do not add a database or new memory service just to copy the architecture.

## Candidate test sequence

For each queue item, make one isolated change on the 25/54 branch. First run offline synthetic packet, token-budget, exact-source, hold, approval, and regression checks. Keep the candidate only if those checks pass without breaking the existing 25/54 regression set; otherwise revert that candidate and preserve the best version.

Then register a fresh blind model-backed panel against the unchanged 25/54 candidate, frozen Compass, rolling summary, and recent turns. Keep the same model, budgets, questions, and scoring rules across arms. The full-transcript validity control must pass 49/54 before interpreting a panel. The prior control scored 18/54, so repair the fixture or schema before spending another full-panel budget. Report each candidate backward against both the 25/54 starting point and the best retained candidate. Preserve regressions as results; never tune on a scored panel and call it fresh.

After an idea clears both stages, keep it only if it improves the predeclared measures without losing holds, adding false approvals, or increasing repeats. Freeze that candidate as the new best, then move to the next queue item. The frozen Compass reference remains fixed throughout.

## Candidate 1 checkpoint — 2026-12-09

**Candidate:** action-language evidence preservation, branched from the 25/54 reader. It adds a small source-retention cue for phrases such as “you may post”; the later reader still checks owner, operation, destination, conditions, and exact source. The 25/54 base and frozen Compass were not edited.

**Pinned artifacts:**

- Frozen checkout: `ab72bd0e60fd8c1043e2950e83cfe132813237a0`, clean.
- 25/54 base `research-reader.mjs`: SHA-256 `DE2FCCEE05540B274752D13A995147D4141B7CD6041BEA252FB71FF8484591D4`.
- 25/54 base `scope-reader-v5.mjs`: SHA-256 `8BCAAD4D39EE4D5F2E8E46CBCD747F006757DBBD785B024460DAA3D67647335B`.
- Candidate v6 `pack-action-evidence-v2.mjs`: SHA-256 `A1BCE655A4ED291ED575EBD5826AE5CCDB99FD84B239E9D44EFA31BA5604A7DA`.
- Candidate v6 `research-reader-v6.mjs`: SHA-256 `1E0A4E022544A0A22BC582791FF3F4ED77A7A86CB907DAB86BD28F7167970D39`.

**Offline synthetic results:**

- The test reproduced the 25/54 base dropping the plain-language approval source.
- Candidate v6 passed nine targeted checks: retained approval and selected-item source, retained an explicit hold, an approval followed by a hold, and multiple action-scoped events, retained a conditional prerequisite, excluded an assistant’s suggestion from owner evidence, kept an item-choice mention from erasing approval, honored the latest hold, and kept an unmet prerequisite unknown.
- The noisy approval case used 190/192 evidence tokens; a multi-event approval/hold case used 187/192.
- The separate 18-case packet preflight passed: expected owner ruling sources present and the cap respected; mean evidence was 46 tokens.

These are packet and deterministic-reader checks only. They do not show a model accuracy gain. The high-noise case is close to the cap and needs more stress cases. Candidate v6 is **not promoted**.

The old full-transcript control scored 18/54, below the registered 49/54 validity threshold. No model-backed panel was run for v6. Before the fresh matched live comparison, resolve the validity failure without changing the frozen Compass or tuning on scored cases.

## Separation from live systems

The 54-probe panel uses synthetic conversations and model API calls. It does not read a personal heartbeat, use STARPORT, or start a Compass tunnel. The live watch trial above is recorded separately. Any production change requires a separate decision after reviewing the fresh comparison results.
