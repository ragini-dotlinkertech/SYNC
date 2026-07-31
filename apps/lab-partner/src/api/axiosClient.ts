/// <reference types="vite/client" />
import { createApiClient } from '@sync-platform/api';

// Placeholder Axios instance designed for future NestJS REST API integration
export const axiosClient = createApiClient({
  baseURL: (import.meta as unknown as { env: Record<string, string> }).env?.VITE_API_BASE_URL || '/api/v1',
  tokenStorageKey: 'synk_lab_access_token',
  onUnauthorized: () => {
    console.warn('[Synk Health Lab Portal] Authentication session expired or unauthorized.');
  },
});
