const BASE = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';

export async function fetchFromBackend(path, options = {}) {
  try {
    const response = await fetch(`${BASE}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      cache: 'no-store',
    });
    if (!response.ok) return null;
    return await response.json();
  } catch (_error) {
    return null;
  }
}

export async function postToBackend(path, body) {
  return fetchFromBackend(path, {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

export async function patchToBackend(path, body) {
  return fetchFromBackend(path, {
    method: 'PATCH',
    body: JSON.stringify(body),
  });
}

export function getBackendUrl() {
  return BASE;
}
