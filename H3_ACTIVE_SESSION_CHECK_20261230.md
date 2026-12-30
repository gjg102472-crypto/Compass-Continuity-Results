# Active Compass H3 session check · December 30, 2026

## What was checked

One connected Project Compass 0.6.8 session was opened during an active Codex turn. The agent called the Compass exchange tool at startup and again at two later due opportunities. The session closed successfully after approximately 6 minutes and 17 seconds.

| Exchange | UTC time | Result | Packet kinds reported |
| --- | --- | --- | --- |
| Startup | 09:01:31 | `PACKET_VALIDATED` | H3, H15, H3 response |
| First follow-up | 09:04:46 | `PACKET_VALIDATED` | H3, H3 response |
| Second follow-up | 09:07:38 | `PACKET_VALIDATED` | H3, H3 response |

The status tool reported the next H3 opportunity counting down and later due. The end tool returned `SESSION_CLOSED` at 09:07:42 UTC. The H15 result was the startup opportunity. A later fifteen-minute reorientation was outside this check.

## What the result supports

The connected build accepted repeated H3 exchanges at due opportunities during this active Codex turn. The agent explicitly initiated each exchange. The server reported `automaticBackground: false`.

This single session does not establish automatic calls every three minutes, unattended operation while a chat is idle, or behavior across other ChatGPT installations. The shared demo depends on its host invoking Compass. The check did not measure response quality or long session reliability.
