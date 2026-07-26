import { POST } from "@/shared/utils/api-utils";
import AuthEndpoints from "@/endpoints/auth-endpoint";
import type {
  LoginCredentials,
  BackendAuthResponse,
  AuthResponse,
} from "./authTypes";

const authService = {
  /**
   * Sign in user
   */
  signIn: async (credentials: LoginCredentials) => {
    const response = await POST<LoginCredentials>({
      URL: AuthEndpoints.signIn,
      body: credentials,
    });

    const backendData = response.data as BackendAuthResponse;

    const normalizedResponse: AuthResponse = {
      accessToken: backendData.data.token,
      user: backendData.data.user,
    };

    return normalizedResponse;
  },

  /**
   * Logout user
   */
  logout: async () => {
    const response = await POST({
      URL: AuthEndpoints.logout,
      body: {},
    });
    return response.data;
  },
};

export default authService;
