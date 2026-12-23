# Cedar Orchard handoff diagnostic

**Result date:** 23 December 2026  
**Test type:** Small live receiving-agent comparison using synthetic word-position exercises  
**Model:** gpt-5.4-mini-2026-03-17  
**Settings:** reasoning none, temperature 0, top_p 1, 384 maximum output tokens

## Question

When the same remembered word-marking procedure reaches a fresh reader through different prompt forms, does a compact source-linked handoff help the reader apply it?

## Results

Each row scores five circle marks and five underline marks on the same sentences for that batch.

| Batch and condition | Circle marks | Underline marks | Total |
| --- | ---: | ---: | ---: |
| Original sentences — full H3/reset context, saved “penultimate” rule | 5/5 | 0/5 | 5/10 |
| Original sentences — full H3/reset context, saved “second-to-last” wording | 5/5 | 0/5 | 5/10 |
| Original sentences — compact source-linked test card | 5/5 | 3/5 | 8/10 |
| Original sentences — direct concise instruction | 5/5 | 5/5 | 10/10 |
| Fresh sentences — direct concise instruction | 5/5 | 4/5 | 9/10 |
| Fresh sentences — compact source-linked test card | 5/5 | 5/5 | 10/10 |

Across the two direct-versus-compact batches, the direct condition scored **19/20** marks and the compact-card condition scored **18/20**. The original full-context handoff scored 5/10 in each wording run. The compact card scored 8/10 on the original sentences and 10/10 on the fresh replication.

## What the test supports

The same reader model applied the underline rule correctly when it received the concise rule directly. In the full-context handoff, circle marks were correct but underline marks were consistently wrong. A short source-linked card performed better than the full orientation on these small batches.

That points to handoff presentation as a useful area to investigate. The conditions do not isolate prompt length, instruction placement, and rule wording, so they do not prove which feature caused the difference. The direct and compact conditions were close overall, and two small batches do not establish a reliable advantage.

## What was tested

The exercise asked the reader to circle a specified word position and underline a specified end-relative position in five sentences. The correction changed the circle position while leaving the underline instruction unchanged. Runs used fresh readers and the same five held-out sentences within each matched batch. There was one live generation call per scored response and no retry.

The compact card preserved the exercise name, setting, source turn, original rule and corrected position. It was assembled by a test-only adapter from the saved synthetic record.

## What was not tested

The production learning-field classifier did not create the compact card. This diagnostic did not test real Token Jar attention or promotion, Basket storage, production reset behavior, or process-restart durability. It is not evidence that field cards caused the improvement, and it is not a broad Compass performance estimate.

## Takeaway

A fresh agent can use a concise procedure when it is directly supplied. In these batches, the compact handoff was usable and the full orientation handoff was not. The next useful check is whether the real field-card path can produce the same compact, source-linked instruction, followed by a larger varied replication.
