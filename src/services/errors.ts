export type ServiceErrorKind = 'network' | 'api' | 'invalid';

export type ServiceError = Error & { kind: ServiceErrorKind };

export function createServiceError(
  kind: ServiceErrorKind,
  message: string
): ServiceError {
  const error = new Error(message) as ServiceError;
  error.kind = kind;
  return error;
}

/** Lỗi không do mình tạo (vd TypeError khi dữ liệu lạ) được coi là "invalid". */
export function getErrorKind(error: unknown): ServiceErrorKind {
  const kind = (error as { kind?: unknown } | null)?.kind;
  return kind === 'network' || kind === 'api' || kind === 'invalid' ? kind : 'invalid';
}

export function isAbortError(error: unknown): boolean {
  return (error as { name?: unknown } | null)?.name === 'AbortError';
}