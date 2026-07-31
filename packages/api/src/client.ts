import axios, { type AxiosInstance } from "axios";

export interface ApiClientConfig {
  /** Base URL for all requests, e.g. import.meta.env.VITE_API_BASE_URL. */
  baseURL: string;
  /** localStorage key the bearer token is read from before each request. */
  tokenStorageKey: string;
  /** Request timeout in ms. Defaults to 10s. */
  timeout?: number;
  /** Called whenever a response comes back 401, e.g. to redirect to /login. */
  onUnauthorized?: () => void;
}

/**
 * Creates an Axios instance wired for JWT bearer auth against localStorage and
 * a global 401 hook. Each app owns its base URL/token key/unauthorized handler
 * so this stays reusable across apps with different auth flows.
 */
export function createApiClient(config: ApiClientConfig): AxiosInstance {
  const { baseURL, tokenStorageKey, timeout = 10000, onUnauthorized } = config;

  const client = axios.create({
    baseURL,
    timeout,
    headers: {
      "Content-Type": "application/json",
    },
  });

  client.interceptors.request.use(
    (requestConfig) => {
      const token = localStorage.getItem(tokenStorageKey);
      if (token && requestConfig.headers) {
        requestConfig.headers.Authorization = `Bearer ${token}`;
      }
      return requestConfig;
    },
    (error) => Promise.reject(error),
  );

  client.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        onUnauthorized?.();
      }
      return Promise.reject(error);
    },
  );

  return client;
}
