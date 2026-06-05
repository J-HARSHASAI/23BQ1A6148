# Stage 2 — Notifications Frontend (Next.js)

This Next.js app implements Stage 2 requirements:

- Runs on `http://localhost:3000` (use `npm run dev`).
- `pages/index` shows priority Top-N notifications.
- `pages/notifications` shows all notifications with filter by type, pagination, and distinguishes viewed vs new notifications via `localStorage`.
- Fetches from `http://4.224.186.213/evaluation-service/notifications` using `limit`, `page`, and `notification_type` query params. Falls back to `public/sample_notifications.json` when the remote API is not reachable.

Quick start:

```bash
cd "QUESTION 2"
npm install
npm run dev
```

Notes:

- Styling uses Material UI. Avoid cluttered UI; pages are intentionally minimal.
- Viewed notifications are recorded in the browser's `localStorage` key `viewed_notifications_v1`.
