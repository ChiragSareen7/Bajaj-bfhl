# BFHL — Hierarchy Processing

A full-stack monorepo that accepts parent→child edge strings, builds hierarchical trees, detects cycles, and returns structured JSON insights. Includes a constellation-themed React frontend for visual exploration.

## Project structure

```
/backend   — Node.js + Express REST API
/frontend  — React (Vite) single-page app
```

## Local development

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # edit identity fields
npm run dev            # http://localhost:3000
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env   # VITE_API_BASE_URL=http://localhost:3000
npm run dev            # http://localhost:5173
```

## API

**Endpoint:** `POST /bfhl`

**Request:**

```json
{
  "data": ["A->B", "A->C", "B->D"]
}
```

**Response (abbreviated):**

```json
{
  "user_id": "yourname_01012000",
  "email_id": "REPLACE_ME@college.edu",
  "college_roll_number": "REPLACE_ME_ROLL",
  "hierarchies": [
    {
      "root": "A",
      "tree": { "A": { "B": { "D": {} }, "C": {} } },
      "depth": 3
    }
  ],
  "invalid_entries": [],
  "duplicate_edges": [],
  "summary": {
    "total_trees": 1,
    "total_cycles": 0,
    "largest_tree_root": "A"
  }
}
```

## Test the sample case

With the backend running:

```bash
cd backend && npm test
```

Or via curl:

```bash
curl -s -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{
    "data": [
      "A->B", "A->C", "B->D", "C->E", "E->F",
      "X->Y", "Y->Z", "Z->X",
      "P->Q", "Q->R",
      "G->H", "G->H", "G->I",
      "hello", "1->2", "A->"
    ]
  }' | jq
```

Expected: 4 hierarchy groups, 3 trees + 1 cycle, `invalid_entries: ["hello","1->2","A->"]`, `duplicate_edges: ["G->H"]`, `largest_tree_root: "A"`.

## Environment variables

### Backend

| Variable | Purpose |
|---|---|
| `EMAIL_ID` | College email in response |
| `COLLEGE_ROLL_NUMBER` | Roll number in response |
| `USER_FULL_NAME` | Name for `user_id` (lowercased, spaces removed) |
| `USER_DOB_DDMMYYYY` | DOB as DDMMYYYY for `user_id` |
| `PORT` | Server port (Render injects this) |

### Frontend

| Variable | Purpose |
|---|---|
| `VITE_API_BASE_URL` | Backend URL — **set at build time** on Render |

## Deployment (Render)

Both services deploy from this repo via `render.yaml`:

1. Push to a public GitHub repository
2. Render Dashboard → **New** → **Blueprint** → connect the repo
3. Render detects `render.yaml` and proposes both services
4. Set env vars: `EMAIL_ID`, `COLLEGE_ROLL_NUMBER`, `USER_FULL_NAME`, `USER_DOB_DDMMYYYY`
5. **Deploy backend first**, copy its live URL (e.g. `https://bfhl-backend.onrender.com`)
6. Set `VITE_API_BASE_URL` to that URL on the **frontend** service, then **redeploy frontend** (Vite bakes env vars at build time)
7. Click Apply/Deploy

### Live URLs (fill in after deployment)

| Service | URL |
|---|---|
| Backend | `https://YOUR-BACKEND.onrender.com` |
| Frontend | `https://YOUR-FRONTEND.onrender.com` |
| GitHub | `https://github.com/YOUR-USER/YOUR-REPO` |

### Render free-tier note

Services sleep after ~15 minutes of inactivity. The first request after sleep can take 30–60+ seconds (cold start). Ping `/health` or visit the backend URL a minute before evaluation.

## License

MIT
