# BFHL Backend

Express REST API for hierarchy processing.

## Setup

```bash
npm install
cp .env.example .env   # optional — edit identity fields
```

## Run locally

```bash
npm run dev    # with file watch
npm start      # production mode
```

Server listens on `PORT` (default `3000`).

## Environment variables

| Variable | Description |
|---|---|
| `PORT` | Server port (Render injects this) |
| `EMAIL_ID` | College email in API response |
| `COLLEGE_ROLL_NUMBER` | Roll number in API response |
| `USER_FULL_NAME` | Full name for `user_id` (spaces stripped, lowercased) |
| `USER_DOB_DDMMYYYY` | Date of birth as DDMMYYYY for `user_id` |

## Test

```bash
npm test
```

Or with curl (server must be running):

```bash
curl -s -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data":["A->B","A->C","B->D"]}'
```

## Endpoints

- `GET /` — health check `{ "status": "ok" }`
- `GET /health` — health check
- `POST /bfhl` — process hierarchy data
