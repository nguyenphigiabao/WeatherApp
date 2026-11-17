import { createServiceError, isAbortError } from '@/services/errors';

/**
 * fetch + parse JSON, có timeout và hỗ trợ hủy (AbortSignal) từ bên ngoài.
 * Phân loại lỗi: network (mất mạng / timeout), api (HTTP != 2xx), invalid (JSON hỏng).
 * Khi bị hủy chủ động thì ném lại AbortError nguyên bản để nơi gọi bỏ qua.
 */
export async function fetchJson(
  url: string,
  signal?: AbortSignal,
  timeoutMs = 12000
): Promise<unknown> {
  const controller = new AbortController();
  let timedOut = false;

  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  const onAbort = () => controller.abort();
  if (signal?.aborted) controller.abort();
  signal?.addEventListener('abort', onAbort);

  try {
    let response: Response;
    try {
      response = await fetch(url, { signal: controller.signal });
    } catch (error) {
      if (timedOut) throw createServiceError('network', 'Request timed out');
      if (isAbortError(error)) throw error;
      throw createServiceError('network', 'Network request failed');
    }

    if (!response.ok) {
      throw createServiceError('api', `API error: HTTP ${response.status}`);
    }

    try {
      return await response.json();
    } catch (error) {
      if (isAbortError(error)) throw error;
      throw createServiceError('invalid', 'Response was not valid JSON');
    }
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
}