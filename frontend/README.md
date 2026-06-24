# BFHL Frontend

React + Vite single-page app for the hierarchy explorer.

## Setup

```bash
npm install
cp .env.example .env   # set VITE_API_BASE_URL
```

## Run locally

```bash
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`). Ensure the backend is running on the URL in `VITE_API_BASE_URL`.

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Environment variables

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Backend API base URL (no trailing slash). Set at **build time** on Render. |
