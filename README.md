# World Vibe Web

> The emotional pulse of the world — live, visual, agentic.

A live world map where every country is colored by its current emotional vibe, derived from real news and social signals, reasoned by an AI agent.

## Project Structure

```
worldvibeweb/
├── frontend/          ← React + Vite + Tailwind + Mapbox GL
├── backend/           ← Python FastAPI (Phase 3)
├── pipeline/          ← Data ingestion + Bronze/Silver/Gold (Phase 3)
└── README.md
```

## Frontend — Phase 1 (current)

Static data, full UI. Run with:

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Environment

Copy `.env.example` or create `frontend/.env`:

```
VITE_MAPBOX_TOKEN=your_mapbox_token_here
```

## Build Roadmap

| Phase | Name              | Status      |
|-------|-------------------|-------------|
| 0     | Design & Setup    | ✅ Done      |
| 1     | Frontend fake data| ✅ Done      |
| 2     | AI Agent Layer    | ⬜ Next      |
| 3     | Data Pipeline     | ⬜           |
| 4     | Connect Everything| ⬜           |
| 5     | Polish & Launch   | ⬜           |

Built by Austrin Dabre · 2026
