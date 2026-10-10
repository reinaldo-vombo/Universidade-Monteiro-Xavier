import { clientEnv } from '../../config/env';
import { ApiError } from '../../error/api-error';

const API_BASE_URL = clientEnv.GATSBY_API_BASE_URL;

export async function fetchJSON(
  path: string,
  method: string = 'GET',
  body: any = null,
  fallback = [],
) {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 10000);
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      method,
      body,
    });

    if (!res.ok) {
      throw new Error(`Request failed: ${res.status} ${res.statusText}`);
    }

    const result = await res.json();

    return result.data ?? fallback;
  } catch (error: any) {
    if (error instanceof ApiError) {
      console.log(error.statusCode);
    }

    return fallback;
  }
}
