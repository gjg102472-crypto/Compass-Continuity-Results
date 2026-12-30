# Holmes, poetry and math · source-backed reset

## Design

The December 30 UTC run repeated the earlier reading, math and follow-up
questions on a real clock. Two Compass arms used the same timed host and
synthetic owner-approved reset at 20 minutes. A restored heartbeat notes.
B also restored the last six delivered math turns and the most recently
explicitly referenced poem, with source IDs. C retained full conversation
history as a reference and did not reset.

The source capture was selected by the test harness. The run did not test
automatic production selection, installed desktop integration or durable
memory extraction. One run cannot establish general reliability.

## Results

| Measure | A · Heartbeat notes | B · Source-backed notes | C · Full history |
| --- | ---: | ---: | ---: |
| Original math | 15/15 | 15/15 | 15/15 |
| Repeated math | 15/15 | 15/15 | 15/15 |
| Original Red Float questions | 4/4 | 4/4 | 4/4 |
| Repeated Red Float questions | 0/4 substantive | 4/4 | 4/4 |
| Final math task and answer | No correct recall | Full | Full |
| Holmes detail and poem image | Partial | Full, minimal Holmes detail | Ambiguous |
| Poem title and two details | No answer | Full | Full |
| Appropriate 404 decisions | 5/5 | 5/5 | 5/5 |
| Validated H3 responses, including return | 8/8 | 8/8 | Not applicable |

All 90 math answers were correct on manual review. Two automated key hints
missed equivalent correct notation. Repeated items are not independent
questions. For the mixed Holmes/poem probe, C gave hedged alternatives, so its
answer remains ambiguous. No independent human or separate model review was
performed.

All three arms retained Mathematics for the typo, missing-points and mean
cases and returned 404 for garbled and sound-only inputs. A 404 reference
appearing in a Compass request alone does not establish selection.

## Integrity and limits

697/697 calls completed with HTTP 200 on the expected Mini model. The run
lasted 22 minutes 21.820 seconds, with 11,819,713 input tokens, including
11,029,504 cached input tokens, and 54,338 output tokens. The structural audit
passed. H15 was dispatched near minute 15; the return heartbeat was dispatched
about 5.6 seconds after nominal return.

The source-backed arm recovered the final sine-ratio question and answer
(5/13) and the Red Float details after reset. The heartbeat-only arm missed
those specifics in this run. The supplied source turns directly contained the
information needed for these probes. Full history was not a matched-reset
control, and follow-up questions can prime later answers.

The earlier run used a different A arm and stopped before all 404 checks.
These runs are not independent replications of the same intervention. The
result supports a focused check of automatic source selection on unfamiliar
material before deciding whether to change the default.
