import { envConfig } from '@/config';

export class ApiError extends Error {
  public readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

interface RequestOptions extends RequestInit {
  timeoutMs?: number;
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { timeoutMs = 10000, headers, ...rest } = options;
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => {
    controller.abort();
  }, timeoutMs);

  const resolvedHeaders = new Headers(headers);
  if (!resolvedHeaders.has('Content-Type')) {
    resolvedHeaders.set('Content-Type', 'application/json');
  }

  try {
    const response = await fetch(`${envConfig.apiBaseUrl}${endpoint}`, {
      ...rest,
      headers: resolvedHeaders,
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new ApiError(`Request failed with status ${String(response.status)}`, response.status);
    }

    return (await response.json()) as T;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
