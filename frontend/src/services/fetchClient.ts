export const API_BASE_URL = process.env.API_URL?.replace(/\/+$/, "") || "";

export class ApiError extends Error {
  constructor(
    public message: string,
    public status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function extractErrorMessage(response: Response, defaultMessage: string) {
  try {
    const errorText = await response.text();
    return errorText || defaultMessage;
  } catch {
    return defaultMessage;
  }
}

export interface FetchOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
}

export async function apiClient<T>(
  endpoint: string,
  { body, headers, ...customConfig }: FetchOptions = {},
  defaultErrorMessage: string = "API request failed",
): Promise<T> {
  const config: RequestInit = {
    ...customConfig,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

  if (!response.ok) {
    const message = await extractErrorMessage(response, defaultErrorMessage);
    throw new ApiError(message, response.status);
  }

  return (await response.json()) as T;
}
