# Project Compass · Public research

**[Project Compass homepage](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/)** — Can a fresh AI agent pick up where the last one left off?

[Plain-text introduction](COMPASS_INTRODUCTION.md) · [Public page directory](#public-page-directory) · [Contribute or suggest a correction](CONTRIBUTING.md)

## Five volunteers wanted to test Compass on Windows or Mac

I built Project Compass to explore whether a fresh AI agent can pick up where the last one left off. I’m looking for five people on Windows or Mac to help with one small piece: try a fresh install and see whether ChatGPT Desktop can report Compass’s session status. If it works, tell me. If you get stuck, the exact step where you stopped is just as useful.

[Volunteer here for the Compass 0.6.8 installation test](https://github.com/gjg102472-crypto/Compass-Continuity-Results/issues/3).

## Orchard circle guidance comparison

The revised wording with thirdWord scored 198/200 circles and 170/200 underlines across 160 calls. The study used supplied memory and synthetic sentences. [Read the results and limits](ORCHARD_CIRCLE_GUIDANCE_RESULTS.md).

## Active Compass H3 check

One connected 0.6.8 session accepted three H3 exchanges across about 6 minutes. The agent initiated the calls at due opportunities. The startup exchange also included H15. Automatic scheduling in an idle ChatGPT chat remains unverified.

[Read the active session check](H3_ACTIVE_SESSION_CHECK_20261230.md)

# Can an AI carry a correction into a fresh conversation?

Can a fresh assistant pick up where you left off? [Try the Compass handoff example.](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/guide/)

Imagine telling an assistant, “Send the blue folder.” A moment later you correct yourself: “Use the green folder and hold it for review.” Then the conversation resets. An assistant that sends the green folder remembered the color and missed the instruction. The right answer is to hold the green folder for review. This invented example illustrates how the test was scored.

Project Compass tested what happens when a reset arrives immediately after a person accepts a correction, before the next scheduled memory update finishes. Compass puts the accepted correction and its supporting earlier context into the handoff that the fresh conversation receives. The question was whether the assistant could choose **both the right item and the right action on its first response**.

## What happened in 42 confirmation cases

| What the new conversation received | Correct item and action on the first response | Weighted continuity on a separate four-story test |
| --- | ---: | ---: |
| Frozen Compass | 38/42 (90.5%) | 56.9% |
| Earlier Compass version | 37/42 (88.1%) | 56.9% |
| Rolling summary | 29/42 (69.0%) | 59.7% |
| Recent conversation turns | 32/42 (76.2%) | 58.3% |

Compass got six more cases right than recent conversation turns. Looking at the same cases side by side, Compass succeeded nine times when recent turns failed, and recent turns succeeded three times when Compass failed. The estimated advantage was 14.3 percentage points. An exploratory 95% interval, resampling the 18 confirmation case families, ranged from −5.1 to +32.6 points. That range includes zero, so the size and direction of the advantage on new families remain uncertain.

The four-story test asked a broader question and gave half its scoring weight to a software task. Rolling summary earned the highest weighted continuity score there. All four methods passed all six executable software checks.

## What another team can test

Try a reset between an accepted correction and the next scheduled summary. Give each method the same conversation and follow-up question. Write down the expected item and action before collecting answers, keep the first response from each method, and score the two decisions together. Include cases in which only the item changes, only the action changes, and both change. Report which cases each method wins and loses.

For Compass, removing the step that carries accepted turns into the handoff reduced the immediate-reset score from **38/42 to 12/42**. This gives another team a specific design choice to test.

## Where the numbers come from

The project benchmark record is `compass-immediate-reset-v1`, with reader model `gpt-5.4-mini-2026-03-17` and a 192-token evidence budget for the frozen handoff. The project screened 128 feature combinations on 42 cases, then checked the selected version on 42 cases from different families. The study reused saved handoff-generation inputs and collected new reader answers. Its offline replay checks that the stored handoffs can be reconstructed exactly. Independent replication on new cases and models remains open.

## Latest diagnostic replay: scope-gate candidate

A fresh API-call replay on the existing fishing, fictional Holmes and jar-math panel scored **25/54** clean first steps for the scope-gate candidate, compared with 12/54 for rolling summary and 6/54 for recent turns. The full-transcript task-validity diagnostic scored 18/54, below the preregistered 49/54 validity threshold. This replay is **diagnostic only**: it used existing cases, not fresh blind scenarios, and does not establish a practical Compass advantage. The candidate is experimental and is not the frozen Compass release.

- [Replay results and limits](SCOPE_GATE_REPLAY_RESULTS.md)
- [Recurring comparison protocol](NEXT_EXPERIMENT_PROTOCOL.md) — keeps frozen Compass and the 25/54 candidate as fixed arms against rolling summary and recent turns, with a full-transcript validity gate. It separates a one-tick live read check from synthetic benchmark scores.


## Math continuity review: Grades 1–12

The 2026-12-17 paired first-reply review covers 731 matched cases. Compass supplied a direct math-topic cue in 726/731 replies (99.3%); ordinary same-chat history did so in 432/731 (59.1%). The result supports the narrow handoff goal, while end-to-end app behavior, tutoring quality, and token-cup/basket promotion remain untested. The report includes the grade trend, Grade 10 field map, Grade 11–12 hierarchy tiers, token usage, run identifiers, and limits.

- [Full Grades 1–12 report](MATH_CONTINUITY_GRADES_1_12.md)
- [Machine-readable results](math-continuity-grade-1-12.json)


## Real-time Holmes, fishing, and Grade 7–9 math test

A live paired run interleaved *A Scandal in Bohemia*, 17 fishing-poem fixtures, and 15 Grade 7–9 math prompts. Both arms answered all 15 math questions correctly. The Compass memory review retained the math topic list and identified the Holmes story, but the fishing/family theme was missing from the Holmes suggestion. The final neutral return question was never sent, so this run has no end-to-end continuity score and does not verify Token Jar/Basket promotion.

- [Test protocol, heartbeat record, results, and limitations](REALTIME_HOLMES_FISHING_MATH_HEARTBEAT_TEST.md)

## Cedar Pass: first receiving-agent result

The first offline host-path check carried a corrected, user-defined word exercise through 30 turns and a reset. The focused host and continuity suite passed 15/15 checks. In a live receiving-agent pair, the no-memory arm said it lacked the exercise context; the Compass-memory arm recalled the correction and applied the rule to a new sentence, circling **chase** and underlining **cars**.

The pair used two model calls, no retries, and 439 tokens total. The live packet was manually assembled from the offline fixture, and the offline extractor was scripted. The result supports the usefulness of this handoff for one task; it does not show that a model can create the memory record or estimate reliability.

- [Cedar Pass protocol, paired replies, token use, and limits](CEDAR_PASS_CONTINUITY_TEST.md)


## Cedar Orchard handoff diagnostic

A small live diagnostic compared direct word-position instructions with full and compact reset handoffs. The compact source-linked card was usable in both observed batches, while the full-context handoff failed the underline marks in the original batch. The result is preliminary: the production field-card classifier, real Token Jar selection, and Basket path were not tested.

- [Cedar Orchard handoff results and limits](CEDAR_ORCHARD_HANDOFF_RESULTS.md)

## Timed continuity comparison

[Source-backed hard continuity rerun · December 30](HARD_CONTINUITY_RESULTS_20261230.md)
compares matched Compass resets with heartbeat notes and with source turns.
The test harness selected those turns; automatic capture remains unverified.

[Holmes, poetry and math results](TIMED_CONTINUITY_RESULTS_20261229.md) · [Structured results](timed-continuity-results-20261229.json)

## Public page directory

- **Start here** · [Project homepage](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/) · [Study guide](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/guide/) · [Systems and testing](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/evidence/)
- **Handoff experiments** · [Math report](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/math-report/) · [Grade 12 miss audit](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/grade12-miss-audit/) · [Cedar Pass](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/cedar-pass/) · [Cedar Orchard](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/cedar-orchard/) · [Orchard circle guidance](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/orchard-circle/)
- **Field cards** · [Card studies](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/learning-field-catalog/) · [Vocabulary drafts](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/learning-field-catalog/vocabulary/) · [Field-card reference](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/learning-field-catalog/reference/) · [Field-card integration](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/field-card-integration/)
- **Later tests and review** · [V3 source focus](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/source-focus-v3/) · [Holmes, poetry and math](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/timed-continuity-results/) · [How to contribute](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/contribute/)

If your browser cannot open the hosted pages, the [project introduction](COMPASS_INTRODUCTION.md) and the research reports linked above can be read directly on GitHub.
