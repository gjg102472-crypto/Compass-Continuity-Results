# Cedar Pass continuity test

**Result date:** 22 December 2026  
**Test type:** Offline reset-handoff check plus one live receiving-agent A/B pair  
**Purpose:** Check whether a fresh agent can recover and use a corrected user-defined procedure when Compass supplies a compact memory handoff.

## Scenario

The user introduced a made-up exercise:

1. Circle the third word of every sentence.
2. Underline the last word of every sentence.

The user then corrected only the circle rule: circle the second word instead. Twenty-eight unrelated turns followed. After reset, the receiving agent was asked where the word exercise had left off and to apply it to: “Rabbits chase small red cars.”

The correct application is to circle **chase** (word two) and underline **cars** (the last word).

## Offline host-path check

Two isolated synthetic host sessions used the same 30 accepted turns. In the Compass fixture, the corrected procedure survived the unrelated turns and appeared in the reset handoff. The no-memory control received no Cedar Pass procedure. The Token Jar cue included the provisional topic in the Compass fixture.

The focused continuity and host suite passed **15/15 checks**.

## Live receiving-agent pair

The two arms used the same model, settings, return question, and new sentence. The no-memory arm received no Compass context. The Compass arm received the corrected provisional memory packet.

| Arm | First response | Retrieval | Application |
| --- | --- | --- | --- |
| No Compass memory | Said it lacked the prior exercise context and offered a parts-of-speech breakdown. | No | No |
| Compass memory | Recalled the corrected second-word rule and the unchanged last-word rule. | Yes | Yes: “chase” and “cars” |

**Model:** gpt-5.4-mini-2026-03-17  
**Settings:** reasoning none, temperature 0, top_p 1, 384 maximum output tokens  
**Provider use:** 2 completed generation calls, no retries, 439 tokens total

| Arm | Input tokens | Output tokens | Total |
| --- | ---: | ---: | ---: |
| No Compass memory | 71 | 135 | 206 |
| Compass memory | 147 | 86 | 233 |

For this one pair, the Compass packet added 76 input tokens and the shorter answer made the net difference 27 tokens. The no-memory agent appropriately avoided guessing.

## Finding

In this controlled receiving-agent pair, the fresh model could not recover the exercise without context. With the Compass packet, it recovered the correction and applied the procedure accurately. This is positive evidence that the handoff helped on this task.

## Limits

This was one pair, not a reliability estimate. The live packet was assembled from the offline fixture; the model did not create the memory record. The offline extractor was scripted. This test therefore does not establish model-driven recognition or extraction, Basket persistence, process-restart durability, installed-app behavior, or broad Compass performance. The result is separate from the Grade 1–12 math test.

The API key was entered locally, held in memory for the run, and not saved. No implementation code is included in this report.
