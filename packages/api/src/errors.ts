import { isAxiosError } from "axios";

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
  isNetworkError: boolean;
}

/** Normalizes an Axios/unknown error into a consistent shape for UI error handling. */
export function toApiError(error: unknown): ApiError {
  if (isAxiosError(error)) {
    return {
      message: error.response?.data?.message ?? error.message,
      status: error.response?.status,
      code: error.code,
      isNetworkError: !error.response,
    };
  }

  if (error instanceof Error) {
    return { message: error.message, isNetworkError: false };
  }

  return { message: "Something went wrong.", isNetworkError: false };
}
