// Local dev fallback only — production builds must set VITE_API_BASE_URL on Render.
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? 'http://localhost:3000' : '');
