const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

type RequestMethod = "GET" | "POST" | "PUT" | "DELETE";

type RequestOptions = {
  method?: RequestMethod;
  body?: unknown;
  headers?: HeadersInit;
};

export const apiClient = async <T>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> => {
  const { method = "GET", body, headers } = options;

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method,

    headers: {
      "Content-Type": "application/json",
      ...headers,
    },

    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    throw new Error("API request failed");
  }

  return response.json();
};
