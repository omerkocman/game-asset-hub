export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5080'
).replace(/\/$/, '');

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  timeoutMs = 5000
): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const isFormData = options.body instanceof FormData;
    const headers: HeadersInit = isFormData
      ? { ...(options.headers ?? {}) }
      : { 'Content-Type': 'application/json', ...(options.headers ?? {}) };

    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  } finally {
    window.clearTimeout(timer);
  }
}
