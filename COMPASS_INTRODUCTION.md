# Project Compass

Compass explores how an assistant can carry an accepted correction and its supporting context into a fresh conversation. The aim is to help the next assistant resume the work with less disruption.

## Try the idea

Imagine asking an assistant to send a blue folder, then correcting the request to hold the green folder for review. After a reset, a useful first response preserves both the green folder and the hold-for-review action. This is an invented example.

- [Interactive public handoff guide](https://compass-math-continuity-grades-1-12.freshname16.chatgpt.site/guide/)
- [Published results and methods](README.md)
- [Hard continuity comparison and limitations](HARD_CONTINUITY_RESULTS_20261230.md)

## What the evidence can tell us

The immediate-reset confirmation reported 38/42 correct first responses for frozen Compass and 32/42 for recent turns. The exploratory interval for the difference included zero. A separate four-story comparison favored rolling summary on its weighted score. These are bounded experiments, and independent replication on new cases remains open. See the README for methods and the differences between comparisons.

Compass depends on source context supplied by the host. The experiments do not establish access to unseen conversations, unattended operation, or durable memory across every host.

## Help review

Try a new synthetic correction-and-reset scenario. Write the expected item and action before collecting responses, use the same prompt and scoring rule for each method, and record failures alongside successes. [Suggest a correction or contribute a result](CONTRIBUTING.md).
