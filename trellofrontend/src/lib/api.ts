import { clearAuth, getToken } from "./auth";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

type ApiOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  auth?: boolean;
};

export type ApiResponse<T> = {
  success: boolean;
  message?: string;
  count?: number;
  data?: T;
  token?: string;
  user?: T;
  company?: unknown;
};

export const apiRequest = async <T>(endpoint: string, options: ApiOptions = {}): Promise<ApiResponse<T>> => {
  const token = getToken();
  const headers: HeadersInit = { "Content-Type": "application/json" };

  if (options.auth !== false && token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_URL}${endpoint}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const payload = (await response.json()) as ApiResponse<T>;
  if (response.status === 401) clearAuth();
  if (!response.ok) throw new Error(payload.message ?? "Request failed");
  return payload;
};
