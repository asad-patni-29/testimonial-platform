interface User {
  id: string;
  email: string;
  name?: string;
}

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface BackendAuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: User;
  };
}

interface AuthResponse {
  accessToken: string;
  user: User;
}

export type {
  User,
  AuthState,
  LoginCredentials,
  BackendAuthResponse,
  AuthResponse,
};
