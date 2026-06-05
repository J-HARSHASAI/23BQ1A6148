# Stage 1

Approach to Priority Inbox

- Priority is computed by combining a static type weight and recency.
- Type weights: Placement = 3, Result = 2, Event = 1.
- Sorting: notifications are ordered first by weight (desc), then by timestamp (newer first).

Implementation notes

- Built a small React (Vite) app that fetches the provided API URL and falls back to bundled sample data when the fetch fails (CORS/protected route).
- The inbox shows a configurable top-N (default 10) and allows downloading the top-N as JSON for submission.
- Timestamps use the provided string format `YYYY-MM-DD HH:MM:SS`. If parsing fails, the notification is treated as oldest.

How this meets requirements

- Does not persist data to DB; works in-memory and uses the provided API.
- Displays top-N most important unread notifications (assumes unread for this stage).
- Includes a design writeup and code in the same repository.

Possible extensions (not required for Stage 1)

- Maintain a sliding top-N efficiently in a streaming system using a bounded min-heap of size N.
- Use user-specific weights or ML model to adjust priorities.
- Add read/unread state and push updates via WebSocket or Server-Sent Events.
