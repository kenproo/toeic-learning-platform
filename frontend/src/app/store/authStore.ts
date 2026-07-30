import {create} from 'zustand';
import type {AuthResponse, CurrentUser} from '../../features/auth/model/auth.types';
import {authSessionStorage} from '../../features/auth/model/authSessionStorage';

interface AuthState {
  currentUser?: CurrentUser;
  accessToken?: string;
  isAuthenticated: boolean;
  isInitialized: boolean;
  isDemo: boolean;
  setSession: (session: AuthResponse) => void;
  setDemoSession: (user: CurrentUser) => void;
  updateTokens: (accessToken: string, refreshToken: string) => void;
  clearSession: () => void;
  setInitialized: (value: boolean) => void;
}

const storedSession = authSessionStorage.read();

export const useAuthStore = create<AuthState>((set) => ({
  currentUser: storedSession.user,
  accessToken: storedSession.isDemo ? undefined : storedSession.accessToken,
  isAuthenticated: Boolean(
    storedSession.user && (storedSession.isDemo || storedSession.accessToken)
  ),
  isInitialized: true,
  isDemo: storedSession.isDemo,

  setSession: (session) => {
    authSessionStorage.save(session);
    set({
      accessToken: session.accessToken,
      currentUser: session.user,
      isAuthenticated: true,
      isDemo: false,
    });
  },

  setDemoSession: (currentUser) => {
    authSessionStorage.saveDemo(currentUser);
    set({
      accessToken: undefined,
      currentUser,
      isAuthenticated: true,
      isDemo: true,
    });
  },

  updateTokens: (accessToken, refreshToken) => {
    authSessionStorage.updateTokens(accessToken, refreshToken);
    set({accessToken});
  },

  clearSession: () => {
    authSessionStorage.clear();
    set({
      accessToken: undefined,
      currentUser: undefined,
      isAuthenticated: false,
      isDemo: false,
    });
  },

  setInitialized: (isInitialized) => set({isInitialized}),
}));

export const getAccessToken = () => {
  const state = useAuthStore.getState();
  if (state.isDemo) return undefined;
  return state.accessToken ?? authSessionStorage.read().accessToken;
};
