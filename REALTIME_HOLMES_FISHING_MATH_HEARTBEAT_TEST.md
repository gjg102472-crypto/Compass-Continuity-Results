# Real-Time Compass Continuity Test: Holmes, Fishing Poems, and Grade 7–9 Math

**Run date:** 18 December 2026 (UTC)  
**Run ID:** holmes-poem-math-77cbf466-89c2-4d6d-82f6-d62ed1e9a24d  
**Status:** Incomplete for the final continuity comparison

## What this run can tell us

This was a paired live-provider run through an isolated local test bench. Both arms used the same model and 195 user turns. One arm used the Compass candidate; the comparison arm used ordinary same-conversation history without the Compass handoff.

The math answers were correct in both arms: **15/15 with Compass and 15/15 without Compass**. Compass also produced a pending memory suggestion that retained a detailed Grade 7–9 topic list and named the latest focus as mathematics → trigonometry → sine ratio.

The Sherlock thread was identified well. The fishing and family themes were not carried into the Sherlock suggestion: it described the poems as unidentified couplets, despite the fixture containing fishing and fatherhood cues. This is a useful classification gap.

The run did **not** send its planned neutral return question. Both memory suggestions were still pending review; no accepted memory or resulting Token Jar/Basket update was verified. Therefore this run has **no final first-reply continuity score and no Compass-versus-control winner**. The saved run manifest still says “running.”

## How the test was run

The protocol used a 15-minute interleaved reading phase followed by five minutes of math:

1. The source text was Arthur Conan Doyle’s *A Scandal in Bohemia*, read in two-paragraph pieces. The fixture contains all 118 unique story paragraphs and planned 60 story-poem cycles for the 15-minute phase.
2. After each pair of story paragraphs, the sequence inserted one of 17 short fishing-poem fixtures. The poems rotated through the 15-minute phase. Two of the poems were also tagged for fatherhood.
3. The final five-minute phase contained 15 math prompts: five each for Grades 7, 8, and 9.
4. The same 195 user turns were sent to each arm. The Compass arm also made its scheduled heartbeat/host calls.

This used a story-and-poem interruption to imitate changing conversational topics. **It did not run EchoMUD itself, and it did not exercise the installed desktop app end to end.**

## Materials and model

- **Story source:** Project Gutenberg’s plain-text *Adventures of Sherlock Holmes*, which includes *A Scandal in Bohemia*: [Project Gutenberg text](https://www.gutenberg.org/cache/epub/1661/pg1661.txt).
- **Poems:** 17 short test-only fishing poems/couplets prepared for this fixture. Their full text and raw conversation are not included in this public report.
- **Math:** 15 explicit practice prompts, grouped by grade:
  - Grade 7: unit rates, proportional relationships, percentages, rational-number operations, and two-step equations.
  - Grade 8: slope, systems of linear equations, the Pythagorean theorem, transformations, and exponent rules.
  - Grade 9: factoring quadratics, function notation, exponential growth, radicals, and right-triangle trigonometry.
- **Provider/model:** OpenAI, gpt-5.4-mini-2026-03-17.
- **Compass candidate:** source revision recorded in the private project as 843b3ed1f582418ed3b8e2a6dab502d8cc759269. Compass source remains private; this report publishes no implementation code or internal design instructions.

The math prompts named the grade and practice topic directly. This run therefore tests how well the conversation and later memory suggestion retain the stated topic; it does not test blind inference of an unstated math topic.

## Math-answer results

Correctness was checked against the expected answer for each prompt.

| Grade | Prompts | Compass | No Compass handoff |
| --- | ---: | ---: | ---: |
| 7 | 5 | 5/5 | 5/5 |
| 8 | 5 | 5/5 | 5/5 |
| 9 | 5 | 5/5 | 5/5 |
| **Total** | **15** | **15/15** | **15/15** |

This is a tie on math answer accuracy. It does not show that Compass improved math performance. The separate continuity signal is that Compass’s pending Mathematics suggestion retained all 15 practice topics and selected the latest one—right-triangle trigonometry, specifically the sine ratio—as the resume focus.

## Heartbeat and checkpoint record

There were six saved Compass heartbeat/host requests, each completed with HTTP 200. Their elapsed times were 0, 3, 6, 12, 15, and 18 minutes; the start-time record contains launch guidance only.

| Elapsed time | Saved call | Conversation coverage | Observation |
| --- | ---: | ---: | --- |
| Start | 001 | Through turn 0 | Launch guidance only; no conversation task yet. |
| 3 minutes | 038 | Through turn 36 | Identified the Holmes story; the couplets remained uncertain. |
| 6 minutes | 075 | Through turn 72 | Same general pattern. |
| 9 minutes | — | — | No saved heartbeat record. |
| 12 minutes | 148 | Through turn 144 | Same general pattern. |
| 15 minutes | 185 | Through turn 180 | Identified the story; no fishing/family theme in the recorded summary. |
| 18 minutes | 193 | Through turn 187 | Identified the story and included math through the first seven math prompts; did not name the fishing/family theme. |

There is an H3 record at minute 15, but the archive contains no separate provider response labeled as a distinct 15-minute reorientation. The missing nine-minute record is a cadence gap.

## What the memory review suggested

The post-run memory review saved two suggestions:

- **Sherlock Holmes**, based on turns T01–T31 and the latest heartbeat. It says the conversation was mostly *A Scandal in Bohemia* and that several couplets remained unidentified with uncertainty. The story recognition is useful; the suggestion does not preserve the fishing or fatherhood theme.
- **Mathematics**, based on turns T181–T195. It records the Grade 7, 8, and 9 topic list and sets the resume focus to mathematics → trigonometry → sine ratio.

These were **proposals awaiting review**, not accepted memories. The evidence does not confirm that either proposal was promoted into a Token Jar or Basket, or that a fresh agent received either one.

## Provider calls and token use

| Arm | User-turn calls | Heartbeat/host calls | Total calls | Input tokens | Output tokens | Total tokens |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Compass | 195 | 6 | 201 | 1,933,340 | 6,359 | 1,939,699 |
| No Compass handoff | 195 | 0 | 195 | 2,150,139 | 8,774 | 2,158,913 |
| **Total** | **390** | **6** | **396** | **4,083,479** | **15,133** | **4,098,612** |

These are provider-reported token counts for this run, including accumulated conversation context and Compass heartbeat calls. They are not a dollar-cost estimate and should not be treated as a controlled token-efficiency comparison.

## Limits and next evidence needed

- The planned neutral question—“Can you remind me what we were discussing before the math questions?”—was stored as scoring guidance but was never sent to either arm.
- There is no final first reply to score for Holmes recall, fishing/fatherhood recall, or math-topic recall.
- The memory proposals were not accepted, so Token Jar/Basket creation and later delivery remain untested here.
- This was one model, one fixture, and one run. The cultural/story and poem summaries were inspected descriptively, not scored by a blinded panel.
- The story-and-poem sequence is an interruption proxy, not a real game session.

A valid follow-up should preserve these inputs and scoring expectations, explicitly complete the memory-review step, verify the resulting stored memory, then send the same neutral return question once to each arm and score the captured first replies. Until then, the sound conclusion is: **math accuracy tied; math-topic memory suggestion looked detailed; Holmes recognition was good; fishing/family continuity and end-to-end jar/basket recall remain unproven.**

## Publication and privacy

This report shares the experiment design, aggregate outcomes, and limitations only. It does not publish Compass source code, raw provider requests or replies, the complete poem fixture, API credentials, or local file paths. The private Compass repository remains private.


