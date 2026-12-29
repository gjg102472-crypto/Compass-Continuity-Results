# Orchard circle guidance comparison

The supplied-memory comparison tested four formats on 200 distinct synthetic
sentences in 40 matched sets. All 160 live Mini calls completed without retries.
Each sentence earned one point for the circle and one for the underline.
Diagnostic words earned no points.

| Condition | Circle | Underline | Total |
|---|---:|---:|---:|
| C0: fourth-word wording | 59/200 | 152/200 | 211/400 |
| C1: fourth-word wording with thirdWord | 79/200 | 147/200 | 226/400 |
| C2: identify third, then circle next | 31/200 | 167/200 | 198/400 |
| C3: identify third, then circle next, with thirdWord | 198/200 | 170/200 | 368/400 |

All conditions requested finalWord. C3 had both marks correct on 169/200
sentences. Its circle score exceeded C1 in 35 sets and tied in 5. It exceeded
C2 in all 40 sets.

The winning wording asks the reader to identify the third word before circling
the word immediately after it. The default Compass provider adapter now
suggests this procedure for the matching accepted-memory correction when the
output format permits diagnostic fields. It preserves user formats and
authorization. Unlike the experiment, the adapter does not enforce a JSON schema.

The experiment used supplied memory, synthetic template-based sentences and one
response per arm per set. It does not establish real reset or retrieval
reliability. The diagnostic is evidence for this specific task.
