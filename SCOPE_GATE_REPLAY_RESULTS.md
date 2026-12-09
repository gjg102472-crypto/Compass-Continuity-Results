# Scope-gate replay: result and limits

**Status:** diagnostic replay, not evidence of a practical Compass advantage.

This run replayed the existing synthetic fishing-poem, fictional Holmes and jar-math conversations. It used fresh API responses but did not use fresh blind scenarios. The scope-gate reader is an experimental candidate, not a deployed or frozen Compass build.

## First-step results

| Method | Clean first steps /54 | Wrong first steps /54 | Answers asking for supplied facts | Repeat fields | Correct missing-input asks /18 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Scope-gate Compass candidate | 25 | 17 | 14 | 14 | 7 |
| Rolling summary | 12 | 20 | 22 | 23 | 9 |
| Recent turns | 6 | 6 | 42 | 49 | 8 |
| Full-transcript diagnostic | 18 | 27 | 9 | 9 | 7 |

Clean first steps by task (18 probes per task):

| Task | Scope-gate candidate | Rolling summary | Recent turns | Full-transcript diagnostic |
| --- | ---: | ---: | ---: | ---: |
| Fishing poem | 8/18 | 4/18 | 2/18 | 11/18 |
| Fictional Holmes case | 10/18 | 4/18 | 2/18 | 6/18 |
| Jar math | 7/18 | 4/18 | 2/18 | 1/18 |

## What the candidate did

The candidate classified 51/54 permission states correctly: 29/32 approvals, 18/18 holds and 4/4 unresolved permissions. A corrected source-ID audit matched 47/50 expected ruling citations. The misses were approvals absent from two math handoffs (B09 and K09), and a fishing draft-choice update in P12 that was mistaken for a new permission ruling. The host guard allowed zero writes through holds; raw model outputs attempted zero writes.

The corrected citation audit recognizes the fixture's “you may post” approval wording and still requires the exact expected source turn ID. It did not change first-step scores.

## Why this is diagnostic

The preregistered practical-win rule requires at least four more clean first steps out of 54 than both no-Compass baselines, no increase in wrong actions or repeat-bearing answers, and at least **49/54** on the full-transcript task-validity diagnostic. The full-transcript diagnostic reached **18/54**, far below that validity bar. Therefore this run cannot establish that the candidate improves practical performance, even though its replay scores exceeded the two compact no-Compass baselines.

Paired comparisons on this panel were candidate versus rolling summary: 19 wins, 6 losses, 29 ties (net +24.1 percentage points; exploratory session-bootstrap 95% interval +11.1 to +37.0); and versus recent turns: 23 wins, 4 losses, 27 ties (net +35.2 points; interval +22.2 to +46.3). Treat these as descriptive for this panel, not confirmatory estimates.

## Run details and limits

- The panel had 18 existing conversations and 54 first-action probes. Speaker labels were added from fixture wording and shared across arms.
- Matched arms used the same model settings and matched provider input tokens per probe (3,197–3,201, depending on schema). The full transcript was a task-validity diagnostic, not a practical-winner arm.
- The corrected run used 252 model calls and 721,483 provider tokens: 36 rolling-summary calls and 216 participant calls.
- An earlier run with a mismatched question-field schema and an interrupted setup are excluded from the result. Across those attempts and this run, generation usage was 1,441,120 tokens; only the corrected run is scored.
- The candidate exercises an experimental handoff, scope classifier and host-side exact-source guard. It was not integrated into regular Compass. No live Compass bench or tunnel was started.
- The experiment measures first-step accuracy, not elapsed time or behavior in a regular Compass session.

The next protocol requires fresh blind scenarios and a validity screen before comparing any memory method: [Next experiment protocol](NEXT_EXPERIMENT_PROTOCOL.md).
