import { useAuthStore } from "../stores/authStore";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

type ApiEnvelope<T> = {
  success: boolean;
  message?: string;
  data: T;
};

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
  }
}

export const apiRequest = async <T>(path: string, options: RequestInit = {}) => {
  const token = useAuthStore.getState().token;
  const isFormData = options.body instanceof FormData;

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });

  const payload = (await response.json().catch(() => ({}))) as Partial<ApiEnvelope<T>>;

  if (!response.ok) {
    throw new ApiError(payload.message ?? "Something went wrong", response.status);
  }

  return payload.data as T;
};
