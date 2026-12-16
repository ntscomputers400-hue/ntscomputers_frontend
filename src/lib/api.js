const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export function apiUrl(path) {
  return `${API_URL}${path}`;
}

export async function apiFetch(path, options = {}) {
  const token = window.localStorage.getItem('nts_access_token');
  const response = await fetch(apiUrl(path), {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || body.success === false) {
    const err = new Error(body?.error?.message || 'Something went wrong.');
    err.statusCode = body?.error?.statusCode || response.status;
    err.details = body?.error?.details;
    throw err;
  }
  return body;
}
