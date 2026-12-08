# Rust × AI Portal

A web portal explaining why AI providers (GitHub, OpenAI, xAI, Anthropic) are moving to Rust.
Content is based on a video transcript about Rust adoption in AI tooling.

- **Backend:** Rust + Axum (`backend/`). Serves the JSON API and the built frontend.
- **Frontend:** React 19 + Tailwind CSS v4 + Vite (`frontend/`).

## API

| Route | Description |
|---|---|
| `GET /api/health` | Health check |
| `GET /api/portal` | All portal content (hero, stats, timeline, case studies, …) |
| `GET /api/case-studies/{id}` | One case study (`copilot`, `codex`, `discord`, `android`) |

Content lives in `backend/src/content.rs`.

## Run (production-style, one server)

```bash
cd frontend && npm install && npm run build
cd ../backend && cargo run --release
# open http://127.0.0.1:3000
```

## Develop (hot reload)

```bash
# terminal 1
cd backend && cargo run
# terminal 2
cd frontend && npm run dev
# open http://localhost:5173  (Vite proxies /api to :3000)
```

Environment variables: `PORT` (default 3000), `FRONTEND_DIST` (default `../frontend/dist`).
