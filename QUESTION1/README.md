# Campus Notifications — Stage 1

This small React app implements a Priority Inbox for notifications.

Quick start

1. Install dependencies:

```bash
npm install
```

2. Run in development:

```bash
npm run dev
```

Notes

- The app attempts to fetch the provided evaluation API. If the remote fetch fails (CORS or protected route), it falls back to bundled sample data located at `src/sample_notifications.json`.
- Use the numeric input to change `top N` and click `Download JSON` to save the top-N results.
