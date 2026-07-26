const AuthEndpoints = {
  signIn: "/auth/login",  // Backend uses /login not /signin
  signUp: "/auth/signup",
  refreshToken: "/auth/refresh-token",
  logout: "/auth/logout",
  forgotPassword: "/auth/forgot-password",
  resetPassword: "/auth/reset-password",
  verifyEmail: "/auth/verify-email",
};

export default AuthEndpoints;
