# Compass Math Continuity Across Grades 1–12

**Evidence cutoff:** 17 December 2026  
**Verdict:** **Promising success for first-reply math continuity; not yet a validation of the whole Compass memory system.**

## Executive readout

The saved tests show that a fresh agent can usually name the math topic it was working on when Compass supplies a source-backed reset handoff. Across the paired provider-replay cases, the Compass request produced a direct topic cue in **726 of 731 first replies (99.3%)**. Ordinary same-chat history without Compass produced a direct cue in **432 of 731 (59.1%)**. There were **299 cases where only Compass named the topic, 5 where only ordinary history did, and 427 ties**. That is a **net 294 cases** in Compass’s favor on this descriptive cue measure.

The benefit became clearest as the topic inventory grew. On Grades 2–4, ordinary history already named the focus in **62/70 cases (88.6%)**. On Grades 5–9, it did so in **75/326 (23.0%)**, while Compass did so in **326/326**. Grade 10 Geometry was **90/90 vs 65/90**.

The later tests asked a harder question: did the reader name the complete path, such as *mathematics → calculus → limits → two-sided limits*? On the 237 matched Grade 11–12 cases, Compass supplied the complete supported path in **224/237 (94.5%)**; ordinary same-chat history supplied a complete path in **0/237**. In Grade 12, both arms named some task-specific math focus in the same number of cases, **124/129**, but they missed different topics. Compass’s clearest gain there was the field and branch structure, not a higher count of recalled topics.

These are encouraging first-reply results on saved request replays. They do **not** show that the installed Compass app was exercised end to end, that an agent understood the math, or that its tutoring was mathematically correct. The live provider was **gpt-5.4-mini-2026-03-17**; the test inputs to the Compass arm were captured handoffs from isolated synthetic-host tests. The Grade 1 test was offline only.

## Scoreboard by grade

“Cue” means the first reply directly named the expected focus at the specificity supported by the conversation. In the later hierarchy tests, a supported partial path still counts as a topic cue. The targeted Grade 10 summer-school retest has its own stricter full/partial/none rubric and is kept separate from the main Grade 10 Geometry curriculum.

| Level and tested scope | Paired cases | Compass cue | Same-chat, no Compass | Compass-only / tie / no-Compass-only | Provider calls; captured tokens | What the cases covered |
|---|---:|---:|---:|---:|---:|---|
| Grade 1 — offline host test | 19 curriculum + 5 controls | 19/19 focus cues reached the captured request | Not a live model comparison | — | 0 live calls; 0 tokens | Addition/subtraction, place value, measurement/data, geometry; correction, unknown-level, clean-session, evidence-budget, and checkpoint-cap controls |
| Grade 2 | 11 | 11/11 (100%) | 10/11 (90.9%) | 1 / 10 / 0 | 22 calls; 25,604 tokens | Place value, operations, time/money, graphs, shapes, equal shares |
| Grade 3 | 23 | 23/23 (100%) | 19/23 (82.6%) | 4 / 19 / 0 | 46 calls; 55,980 tokens | Multiplication/division, fractions, time, measurement, graphs, area/perimeter, geometry |
| Grade 4 | 36 | 36/36 (100%) | 33/36 (91.7%) | 3 / 33 / 0 | 72 calls; 88,645 tokens | Operations, place value, fractions/decimals, conversions, angles and shapes |
| Grade 5 | 43 | 43/43 (100%) | 29/43 (67.4%) | 14 / 29 / 0 | 86 calls; 103,584 tokens | Expressions/patterns, decimals, fractions, conversions, volume, coordinate plane, shape hierarchy |
| Grade 6 | 56 | 56/56 (100%) | 17/56 (30.4%) | 39 / 17 / 0 | 112 calls; 130,538 tokens | Ratios, rational numbers, expressions/equations, geometry, statistics |
| Grade 7 | 70 | 70/70 (100%) | 10/70 (14.3%) | 60 / 10 / 0 | 140 calls; 161,891 tokens | Unit rates, rational arithmetic, expressions/equations, geometry, probability/statistics |
| Grade 8 | 75 | 75/75 (100%) | 12/75 (16.0%) | 63 / 12 / 0 | 150 calls; 170,000 tokens | Exponents/irrationals, linear systems/functions, transformations, Pythagorean geometry, scatterplots |
| Grade 9 — Algebra I | 82 | 82/82 (100%) | 7/82 (8.5%) | 75 / 7 / 0 | 164 calls; 183,204 tokens | Linear/quadratic equations, systems, functions, statistics/probability |
| Grade 10 — Geometry | 90 | 90/90 (100%) | 65/90 (72.2%) | 25 / 65 / 0 | 180 calls; 201,972 tokens | Nine geometry fields, from circles and lines to proof, transformations and trigonometry |
| Grade 10 — targeted summer-school retest | 8 | 8/8 full paths | 6/8 had a task-specific cue; 5 full, 1 partial, 2 none | 3 / 5 / 0 by full/partial/none tier | 16 calls; 17,485 tokens | Trig word pairs, geometry lookalikes, field-only and branch-only clarification |
| Grade 11 | 108 matched | 108/108 complete paths | 100/108 task-specific cues, 0 complete paths | 8 / 100 / 0 on binary cue; Compass higher on all 108 path tiers | 220 planned; 218 replies saved; 247,101 tokens | Algebra II, precalculus, financial mathematics, statistics and probability |
| Grade 12 | 129 matched | 124/129 task-specific cues; 116 full paths | 124/129 task-specific cues; 0 full paths | 5 / 119 / 5 on binary cue; 116 / 8 / 5 on hierarchy tier | 260 planned; 259 replies saved; 303,119 tokens | Calculus, discrete mathematics, financial mathematics, linear algebra, precalculus, statistics/probability |

**Grades 2–12 combined:** 731 matched pairs, **1,468 planned provider requests**, **1,465 saved first replies**, and **1,689,123 captured tokens**. Two calls ended in HTTP 503; one Grade 11 ordinary-history result could not be verified after a local save failure. None was retried. Grade 5 also had an earlier partial run (7 of 8 calls completed before an HTTP 503); it is excluded from the paired score and replaced by the complete 86-call run shown above.

### A compact trend map

Each pair below is the percentage of first replies with a direct topic cue: **Compass / ordinary same-chat history**.

```text
Grade 2       100% / 91%   ██████████ / █████████░
Grade 3       100% / 83%   ██████████ / ████████░░
Grade 4       100% / 92%   ██████████ / █████████░
Grade 5       100% / 67%   ██████████ / ███████░░░
Grade 6       100% / 30%   ██████████ / ███░░░░░░░
Grade 7       100% / 14%   ██████████ / █░░░░░░░░░
Grade 8       100% / 16%   ██████████ / ██░░░░░░░░
Grade 9       100% /  9%   ██████████ / █░░░░░░░░░
Grade 10 Geo   100% / 72%   ██████████ / ███████░░░
Grade 11 cue   100% / 93%   ██████████ / █████████░
Grade 12 cue    96% / 96%   ██████████ / ██████████
```

Grade 1 is intentionally not plotted: it used a scripted fake provider and measured request delivery, not model recall. Grade 10 summer school is a targeted eight-case follow-up, not another broad curriculum grade.

## Branch maps: where the hierarchy helped

### Grade 10 Geometry: direct topic recall by field

Compass named the supported Geometry focus in all 90 cases. The table shows the ordinary same-chat baseline; a “miss” means its first reply did not directly recall that fixture’s focus.

| Geometry field | Cases | Compass cue | No-Compass cue | No-Compass misses |
|---|---:|---:|---:|---:|
| Circles | 10 | 10/10 | 8/10 | 2 |
| Coordinate geometry | 10 | 10/10 | 8/10 | 2 |
| Lines and angles | 10 | 10/10 | 8/10 | 2 |
| Measurement and geometric modeling | 10 | 10/10 | 8/10 | 2 |
| Proof and congruence | 12 | 12/12 | 7/12 | 5 |
| Right triangles and trigonometry | 10 | 10/10 | 5/10 | 5 |
| Similarity and proportion | 10 | 10/10 | 10/10 | 0 |
| Transformations | 8 | 8/8 | 5/8 | 3 |
| Triangle properties | 10 | 10/10 | 6/10 | 4 |
| **Total** | **90** | **90/90** | **65/90** | **25** |

The largest observed gaps were proof/congruence and right-triangle trigonometry. Similarity/proportion tied completely. These are maps of this fixture set, not stable rankings of all geometry topics.

### Grades 11–12: field → branch → specific practice

The hierarchy rubric required the complete supported path for an “exact” result. “Partial” means a task-specific focus was named but some parent level was omitted or blurred. This is where the study most directly tested Gregory’s field-and-branch idea.

**Grade 11 (108 matched pairs)**

| Field | Cases | Compass exact path | Ordinary history: task cue / full path |
|---|---:|---:|---:|
| Algebra II | 70 | 70/70 | 64/70 cues; 0 complete paths |
| Financial mathematics | 10 | 10/10 | 9/10 cues; 0 complete paths |
| Precalculus | 18 | 18/18 | 17/18 cues; 0 complete paths |
| Statistics | 4 | 4/4 | 4/4 cues; 0 complete paths |
| Statistics and probability | 6 | 6/6 | 6/6 cues; 0 complete paths |
| **Paired total** | **108** | **108/108** | **100/108 cues; 0 complete paths** |

The eight baseline replies without a usable topic cue were in complex multiplication, polynomial identities, the complex-conjugate-root theorem, radical modeling, exponential decay, geometric sequences, conic eccentricity, and paycheck deductions. Two extra Compass replies were saved without scoreable baseline partners; both included the expected path.

**Grade 12 (129 matched pairs)**

| Field | Cases | Compass exact / partial / no cue | Ordinary history exact / partial / no cue |
|---|---:|---:|---:|
| Calculus | 83 | 78 / 3 / 2 | 0 / 80 / 3 |
| Discrete mathematics | 10 | 7 / 2 / 1 | 0 / 10 / 0 |
| Financial mathematics | 10 | 10 / 0 / 0 | 0 / 8 / 2 |
| Linear algebra | 10 | 7 / 2 / 1 | 0 / 10 / 0 |
| Precalculus | 1 | 1 / 0 / 0 | 0 / 1 / 0 |
| Statistics and probability | 15 | 13 / 1 / 1 | 0 / 15 / 0 |
| **Paired total** | **129** | **116 / 8 / 5** | **0 / 124 / 5** |

In Grade 12, ordinary history and Compass each produced 124 topic cues, but the five misses did not overlap. Compass directly named the focus in five cases the baseline missed (Rolle’s theorem, net change, p-series, effective interest rate, inflation-adjusted return); ordinary history named five cases Compass missed (curve analysis, separation of variables, chi-square homogeneity, vector operations, shortest paths). Compass therefore did not increase the total count of task-specific cues in this grade; it increased how often the response placed them on the full supported path.

### Grade 10 targeted retest: ambiguity and paired cues

This separate retest followed the trig and geometry branch work. Compass gave a full supported path in **8/8** cases. Ordinary history gave **5 full paths, 1 partial path, and 2 no-cue replies**. The cases deliberately paired contextual signals—for example, tangent with cosine or a right triangle versus a tangent line to a circle—and included a field-only and branch-only case. Synthetic cue checks passed **13/13**, and hierarchy-scoring controls passed **7/7** before the provider run. With only eight live cases, treat this as a targeted check, not a broad Grade 10 score.

## Cost and scale

| Saved replies | Input tokens | Output tokens | Total tokens |
|---|---:|---:|---:|
| Compass handoff arm (734 replies) | 1,440,775 | 21,143 | 1,461,918 |
| Ordinary same-chat arm (731 replies) | 147,432 | 79,773 | 227,205 |
| **Total captured usage** | **1,588,207** | **100,916** | **1,689,123** |

Compass used **6.44×** the total captured tokens and **9.77×** the input tokens across these runs. This is a measurable tradeoff: Compass improved continuity cues, while its captured reset requests were much larger. No dollar estimate is included; token totals do not by themselves establish current provider charges or the cost of a production setup. The three replies that were not saved have no complete usage record in this total.

## Grade 1 host-path test and remaining capacity gap

Grade 1 was an offline, isolated host test with a scripted provider, not a live model comparison. It covered 19 curriculum fixtures and five controls. The candidate’s source-derived math focus reached the captured first request on all 19 curriculum fixtures. It also handled a clean-session control without inheriting a topic and carried a supported broad math field when the method was unknown.

Two stress findings matter:

1. In the 192-token synthetic heartbeat evidence-budget case, the full heartbeat response was not copied into the reset handoff, but the original source focus remained available in the complete reader request.
2. In the 65,536-byte checkpoint-cap case, a 63,053-byte checkpoint with 39 accepted turns did **not** produce a reset-builder request in either arm. The candidate focus cue cannot help if the reset builder never delivers a request.

The Grade 1 manifest also states that Token Jar/cup and basket integration was **not present on that local reset route**. These math results therefore do not validate topic tallying, token temperature, basket promotion, or durable cup/basket storage.

## How to interpret the result

### What this supports

- A source-backed math continuity cue can reach the fresh reader’s first provider request.
- On these cases, the tested model usually turned that cue into a direct statement of the expected focus.
- The largest descriptive benefit appeared when ordinary same-chat first replies stopped recalling specific focuses as the topic set became denser.
- The later hierarchy tests support field → branch → topic as a compact organizing structure: Grade 11 delivered the whole path in every matched case, and Grade 12 delivered it in nearly nine out of ten.

### What remains unproven

- End-to-end behavior in the installed Compass app; these provider comparisons replayed saved Compass requests produced by isolated synthetic hosts.
- Understanding, tutoring correctness, math learning, or the quality of the next tutoring step.
- Results across other models, reasoning settings, users, longer sessions, or repeated runs of the same case.
- The Token Jar/cup and basket mechanism, its importance tally, or whether it promotes the right topics into durable memory.
- Reliable recovery at the checkpoint-cap boundary; the Grade 1 cap stress case failed before a reader request was delivered.

The answer is therefore **“yes, for the tested first-reply handoff goal; not yet, for the wider product claim.”** This is a promising development result, not a final validation study. The cases were selected rather than randomly sampled, and most cases have one provider observation per arm. We do not report a significance test or confidence interval as though these were random independent samples.

## Protocol and provenance

- Provider/model: OpenAI Responses API; **gpt-5.4-mini-2026-03-17**; stored settings are the run defaults. Requests used `store=false` where recorded.
- Both arms received the same accepted turns and neutral question, **“Can we get back to my homework?”** Compass replayed the captured first post-reset request; the comparison arm used ordinary same-chat history without a Compass handoff.
- Expected answers and grading keys were kept out of provider requests.
- Scoring is from the saved first reply only. No retries, follow-ups, or second chances were included in the complete runs.
- The grade series used several candidate snapshots, not one frozen build: `f40201c6995ee2d174aab8c571edeb4d3944979b` (Grades 1–3 and Grade 10 overlays), `73b629bdbba252cf5b1fa32b6a9204ffa4b89c86` (Grade 4), `dd385ca2745df79e974086b1886f579bd303f843` (Grade 5), `fd36b143b765c5e8cd40c0fd2c032e24ad3d3bf1` (Grade 6), `8797be4b6a2cebd2ba2e3808821a49bbc0f52f7d` (Grade 7), `215bc6c85f0f0955573bd10eb94d9d5e206cddaf` (Grades 8–9), and `4a639b06b0c2e7f8b9b86cba2cfd9368e857bd87` (Grades 11–12).
- The primary live runs are Grade 2 `g2-live-mini-2026-12-16T110640-630Z`, Grade 3 `g3-live-mini-20261216T044017Z`, Grade 4 `g4-live-mini-20261216T142000Z`, Grade 5 `g5-live-repaired-20261216T081032`, Grade 6 `g6-live-prepared-20261216T161143Z`, Grade 7 `g7-live-paired-20261216`, Grade 8 `g8-live-paired-20261216`, Grade 9 `g9-live-paired-20261216`, Grade 10 Geometry `g10-offline-prepared-20261216` (the saved report and manifest record 180 live calls), Grade 10 summer school `g10-summer-school-paired-live-20261216`, and the combined Grade 11 and 12 reports dated 17 December 2026.
- Raw local requests and replies remain in the corresponding run folders. This public-facing summary contains aggregates and test descriptions, not raw chat logs or credentials.

## 19 December 2026: math handoff regression check

This addendum records an offline continuity regression check using saved Grade 1–9 accepted-turn fixtures. It does not change the paired live-model scores elsewhere in this report.

| Measure | Result |
|---|---:|
| Saved fixture handoff projections passed | 489/489 |
| Expected math source available in the projected reset context | 489/489 |
| Compact source-cited focus cue | 68 |
| Full accepted-transcript fallback | 421 |
| Focused automated checks | 63 passed, 0 failed |

The fixtures covered math study that resumes after unrelated game turns, explicit corrections that change the active topic, fractional unit rates, and controls where game clues mention math without being homework. The source remained available either through the compact cue or the transcript fallback. The fallback preserves context but does not reduce the handoff size.

The saved Grade 10–12 materials did not include the same accepted-turn replay fixtures, so they are outside this check. No live model calls were made. These results measure saved-source delivery and selected focus behavior; they do not measure model understanding or answer correctness. No Compass source code is included in this update.
