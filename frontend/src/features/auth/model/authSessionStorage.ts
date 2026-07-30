import type {AuthResponse, CurrentUser} from './auth.types';

const STORAGE_KEYS = {
  accessToken: 'toeic_access_token',
  refreshToken: 'toeic_refresh_token',
  currentUser: 'toeic_current_user',
  permissions: 'toeic_permissions',
  demoSession: 'toeic_demo_session',
} as const;

function storageAvailable() {
  return typeof window !== 'undefined' && typeof window.sessionStorage !== 'undefined';
}

function isCurrentUser(value: unknown): value is CurrentUser {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<CurrentUser>;
  return typeof candidate.id === 'string'
    && typeof candidate.email === 'string'
    && typeof candidate.fullName === 'string'
    && Array.isArray(candidate.roles)
    && candidate.roles.every((role) => typeof role === 'string')
    && Array.isArray(candidate.permissions)
    && candidate.permissions.every((permission) => typeof permission === 'string');
}

function readUser(): CurrentUser | undefined {
  if (!storageAvailable()) return undefined;
  try {
    const rawUser = sessionStorage.getItem(STORAGE_KEYS.currentUser);
    if (!rawUser) return undefined;
    const user: unknown = JSON.parse(rawUser);
    if (isCurrentUser(user)) return user;
  } catch {
    // Corrupted browser state is treated as an expired session.
  }
  authSessionStorage.clear();
  return undefined;
}

export const authSessionStorage = {
  read() {
    if (!storageAvailable()) {
      return {user: undefined, accessToken: undefined, refreshToken: undefined, isDemo: false};
    }
    const session = {
      user: readUser(),
      accessToken: sessionStorage.getItem(STORAGE_KEYS.accessToken) ?? undefined,
      refreshToken: sessionStorage.getItem(STORAGE_KEYS.refreshToken) ?? undefined,
      isDemo: sessionStorage.getItem(STORAGE_KEYS.demoSession) === 'true',
    };
    if (!session.user && (session.accessToken || session.refreshToken || session.isDemo)) {
      authSessionStorage.clear();
      return {user: undefined, accessToken: undefined, refreshToken: undefined, isDemo: false};
    }
    return session;
  },

  save(session: AuthResponse) {
    if (!storageAvailable()) return;
    sessionStorage.setItem(STORAGE_KEYS.accessToken, session.accessToken);
    sessionStorage.setItem(STORAGE_KEYS.refreshToken, session.refreshToken);
    sessionStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(session.user));
    sessionStorage.setItem(STORAGE_KEYS.permissions, JSON.stringify(session.user.permissions));
    sessionStorage.removeItem(STORAGE_KEYS.demoSession);
  },

  saveDemo(user: CurrentUser) {
    if (!storageAvailable()) return;
    sessionStorage.removeItem(STORAGE_KEYS.accessToken);
    sessionStorage.removeItem(STORAGE_KEYS.refreshToken);
    sessionStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(user));
    sessionStorage.setItem(STORAGE_KEYS.permissions, JSON.stringify(user.permissions));
    sessionStorage.setItem(STORAGE_KEYS.demoSession, 'true');
  },

  updateTokens(accessToken: string, refreshToken: string) {
    if (!storageAvailable()) return;
    sessionStorage.setItem(STORAGE_KEYS.accessToken, accessToken);
    sessionStorage.setItem(STORAGE_KEYS.refreshToken, refreshToken);
  },

  clear() {
    if (!storageAvailable()) return;
    Object.values(STORAGE_KEYS).forEach((key) => sessionStorage.removeItem(key));
  },
};
