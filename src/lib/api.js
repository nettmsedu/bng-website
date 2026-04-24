/**
 * Thin fetch wrapper. Uses the /api proxy set up in next.config.mjs
 * which forwards to the Express backend (default http://localhost:5000).
 */

const DEFAULT_HEADERS = { 'Content-Type': 'application/json' };

function getToken() {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem('bng_token');
}

async function request(path, { method = 'GET', body, headers = {}, auth = false } = {}) {
  const finalHeaders = { ...DEFAULT_HEADERS, ...headers };
  if (auth) {
    const token = getToken();
    if (token) finalHeaders.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(`/api${path}`, {
    method,
    headers: finalHeaders,
    body: body ? JSON.stringify(body) : undefined,
  });
  let data;
  try {
    data = await res.json();
  } catch {
    data = { success: false, message: 'Invalid server response' };
  }
  if (!res.ok) {
    const err = new Error(data?.message || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const api = {
  get: (path, opts) => request(path, { ...opts, method: 'GET' }),
  post: (path, body, opts) => request(path, { ...opts, method: 'POST', body }),
  put: (path, body, opts) => request(path, { ...opts, method: 'PUT', body }),
  patch: (path, body, opts) => request(path, { ...opts, method: 'PATCH', body }),
  del: (path, opts) => request(path, { ...opts, method: 'DELETE' }),
};

export default api;
