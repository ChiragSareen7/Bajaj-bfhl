import { API_BASE_URL } from '../config.js';

export async function submitBfhl(data) {
  if (!API_BASE_URL) {
    throw new Error(
      'API URL is not configured. Set VITE_API_BASE_URL before building the frontend.'
    );
  }

  const response = await fetch(`${API_BASE_URL}/bfhl`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data }),
  });

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      body?.error || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  if (!body || !Array.isArray(body.hierarchies)) {
    throw new Error('Received an unexpected response from the server.');
  }

  return body;
}
