import client from '../../../shared/api/axiosClient';
import {unwrapApiData} from '../../../shared/api/unwrapApiResponse';
import {API_ENDPOINTS} from '../../../shared/constants/apiEndpoints';
import type {ApiResponse} from '../../../shared/types/api';
import type {
  AuthResponse,
  CurrentUser,
  RegistrationResponse,
} from '../model/auth.types';

export const authApi = {
  login: (body: {email: string; password: string}) =>
    client.post<ApiResponse<AuthResponse>>(API_ENDPOINTS.auth.login, body)
      .then((response) => unwrapApiData(response.data)),

  register: (body: {email: string; fullName: string; password: string}) =>
    client.post<ApiResponse<RegistrationResponse>>(API_ENDPOINTS.auth.register, body)
      .then((response) => unwrapApiData(response.data)),

  verifyEmail: (body: {email: string; code: string}) =>
    client.post<ApiResponse<AuthResponse>>(API_ENDPOINTS.auth.verifyEmail, body)
      .then((response) => unwrapApiData(response.data)),

  resendVerification: (email: string) =>
    client.post<ApiResponse<void>>(API_ENDPOINTS.auth.resendVerification, {email})
      .then((response) => response.data),

  forgotPassword: (email: string) =>
    client.post<ApiResponse<void>>(API_ENDPOINTS.auth.forgotPassword, {email})
      .then((response) => response.data),

  resetPassword: (body: {email: string; code: string; newPassword: string}) =>
    client.post<ApiResponse<void>>(API_ENDPOINTS.auth.resetPassword, body)
      .then((response) => response.data),

  google: (credential: string) =>
    client.post<ApiResponse<AuthResponse>>(API_ENDPOINTS.auth.google, {credential})
      .then((response) => unwrapApiData(response.data)),

  me: () =>
    client.get<ApiResponse<CurrentUser>>(API_ENDPOINTS.auth.me)
      .then((response) => unwrapApiData(response.data)),

  logout: (refreshToken: string) =>
    client.post<ApiResponse<void>>(API_ENDPOINTS.auth.logout, {refreshToken})
      .then((response) => response.data),
};

export type {AuthResponse, RegistrationResponse} from '../model/auth.types';
