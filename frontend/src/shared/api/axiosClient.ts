import axios, {type InternalAxiosRequestConfig} from 'axios';
import {getAccessToken, useAuthStore} from '../../app/store/authStore';
import type {AuthResponse} from '../../features/auth/model/auth.types';
import {authSessionStorage} from '../../features/auth/model/authSessionStorage';
import {runtimeConfig} from '../config/runtimeConfig';
import {API_ENDPOINTS} from '../constants/apiEndpoints';
import type {ApiResponse} from '../types/api';
import {unwrapApiData} from './unwrapApiResponse';

type RetryableRequest = InternalAxiosRequestConfig & {_retry?: boolean};

const defaultConfig = {
  baseURL: runtimeConfig.apiBaseUrl,
  timeout: runtimeConfig.apiTimeoutMs,
  headers: {'Content-Type': 'application/json'},
};

const client = axios.create(defaultConfig);
const refreshClient = axios.create(defaultConfig);
let refreshPromise: Promise<AuthResponse> | null = null;

const publicAuthEndpoints = new Set<string>([
  API_ENDPOINTS.auth.register,
  API_ENDPOINTS.auth.login,
  API_ENDPOINTS.auth.google,
  API_ENDPOINTS.auth.verifyEmail,
  API_ENDPOINTS.auth.resendVerification,
  API_ENDPOINTS.auth.forgotPassword,
  API_ENDPOINTS.auth.resetPassword,
  API_ENDPOINTS.auth.refresh,
]);

function requestId() {
  return globalThis.crypto?.randomUUID?.()
    ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function isPublicAuthRequest(url?: string) {
  if (!url) return false;
  return publicAuthEndpoints.has(url.split('?')[0]);
}

async function refreshSession() {
  const refreshToken = authSessionStorage.read().refreshToken;
  if (!refreshToken) throw new Error('Không tìm thấy refresh token.');

  const response = await refreshClient.post<ApiResponse<AuthResponse>>(
    API_ENDPOINTS.auth.refresh,
    {refreshToken},
    {headers: {'X-Request-Id': requestId()}},
  );
  return unwrapApiData(response.data);
}

client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  config.headers['X-Request-Id'] = requestId();
  return config;
});

client.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error)) return Promise.reject(error);

    const request = error.config as RetryableRequest | undefined;
    const canRefresh = error.response?.status === 401
      && request
      && !request._retry
      && !isPublicAuthRequest(request.url)
      && !useAuthStore.getState().isDemo;

    if (!canRefresh) return Promise.reject(error);
    request._retry = true;

    try {
      refreshPromise ??= refreshSession().finally(() => {
        refreshPromise = null;
      });
      const session = await refreshPromise;
      useAuthStore.getState().setSession(session);
      request.headers.Authorization = `Bearer ${session.accessToken}`;
      return client(request);
    } catch (refreshError) {
      useAuthStore.getState().clearSession();
      return Promise.reject(refreshError);
    }
  },
);

export default client;
