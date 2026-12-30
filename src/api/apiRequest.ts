import { ApiError, type FieldErrors } from './ApiError';

interface ProblemDetails {
  title?: string | null;
  detail?: string | null;
  errors?: FieldErrors;
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
}

const unreachableMessage = 'FineBank cannot be reached. Please try again in a moment.';

const statusMessages: Record<number, string> = {
  401: 'Your session has ended. Please log in again.',
  429: 'Too many attempts. Please try again later.',
  502: unreachableMessage,
  503: unreachableMessage,
  504: unreachableMessage,
};

const unexpectedMessage = 'Something went wrong. Please try again.';

let lastResponseTime = Date.now();

export const getLastResponseTime = () => lastResponseTime;

const readProblem = async (response: Response): Promise<ProblemDetails> => {
  try {
    return ((await response.json()) as ProblemDetails | null) ?? {};
  } catch {
    return {};
  }
};

const toApiError = async (response: Response) => {
  const problem = await readProblem(response);
  const fieldErrors = Object.fromEntries(
    Object.entries(problem.errors ?? {}).map(([field, messages]) => [
      field.charAt(0).toLowerCase() + field.slice(1),
      messages,
    ]),
  );
  const message =
    problem.detail ||
    Object.values(fieldErrors)[0]?.[0] ||
    statusMessages[response.status] ||
    unexpectedMessage;

  return new ApiError(response.status, message, fieldErrors);
};

export const apiRequest = async <TResponse = void>(
  path: string,
  { method = 'GET', body, signal }: RequestOptions = {},
): Promise<TResponse> => {
  const isFormData = body instanceof FormData;

  let response: Response;
  try {
    response = await fetch(`/api${path}`, {
      method,
      signal,
      headers:
        body === undefined || isFormData ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined || isFormData ? (body as FormData | undefined) : JSON.stringify(body),
    });
  } catch (error) {
    if (signal?.aborted) {
      throw error;
    }
    throw new ApiError(0, unreachableMessage);
  }

  lastResponseTime = Date.now();

  if (!response.ok) {
    throw await toApiError(response);
  }

  const text = await response.text();
  return (text ? JSON.parse(text) : undefined) as TResponse;
};
