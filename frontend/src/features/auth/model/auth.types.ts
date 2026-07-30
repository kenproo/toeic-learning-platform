export interface CurrentUser {
  id: string;
  email: string;
  fullName: string;
  roles: string[];
  permissions: string[];
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: CurrentUser;
}

export interface RegistrationResponse {
  email: string;
  verificationRequired: boolean;
  expiresInSeconds: number;
}
