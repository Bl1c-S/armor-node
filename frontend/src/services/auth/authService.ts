// frontend/src/services/authService.ts

import {
  AuthResponse,
  AuthUser,
  LoginCredentials,
  RegisterCredentials,
} from "@/types/auth";
import { AUTH_STRINGS } from "@/constants/auth";
import { apiClient, ApiError } from "../fetchClient";

const GOOGLE_AUTH_ENDPOINT = "https://accounts.google.com/o/oauth2/v2/auth";

function getGoogleRedirectUri(providedUri?: string): string {
  if (providedUri) return providedUri;
  if (process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI) {
    return process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI;
  }
  if (typeof window !== "undefined") {
    return `${window.location.origin}/login`;
  }
  return "";
}

export const authService = {
  /**
   * Registers a new user.
   */
  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    return apiClient<AuthResponse>("/api/auth/register", {
      method: "POST",
      body: credentials,
    }, AUTH_STRINGS.ERRORS.REGISTER_FAILED);
  },

  /**
   * Authenticates an existing user and returns tokens.
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    return apiClient<AuthResponse>("/api/auth/login", {
      method: "POST",
      body: credentials,
    }, AUTH_STRINGS.ERRORS.LOGIN_FAILED);
  },

  /**
   * Refreshes the access token using the refresh token.
   */
  async refreshToken(token: string): Promise<AuthResponse> {
    return apiClient<AuthResponse>("/api/auth/refresh", {
      method: "POST",
      body: { refreshToken: token },
    }, "Failed to refresh token");
  },

  /**
   * Fetches the current user profile.
   */
  async getCurrentUser(accessToken: string): Promise<AuthUser> {
    return apiClient<AuthUser>("/api/auth/me", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }, "Failed to fetch user profile");
  },

  /**
   * Generates Google OAuth 2.0 authorization URL.
   */
  getGoogleAuthUrl(redirectUri?: string, state?: string): string {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
    const redirect = getGoogleRedirectUri(redirectUri);

    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirect,
      response_type: "code",
      scope: "openid email",
      prompt: "select_account",
      access_type: "offline",
    });

    if (state) {
      params.set("state", state);
    }

    return `${GOOGLE_AUTH_ENDPOINT}?${params.toString()}`;
  },

  /**
   * Initiates Google OAuth redirect flow.
   */
  initiateGoogleAuth(redirectUri?: string, state?: string): void {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId) {
      throw new ApiError(AUTH_STRINGS.ERRORS.UNEXPECTED, 500);
    }
    window.location.href = this.getGoogleAuthUrl(redirectUri, state);
  },

  /**
   * Authenticates user using Google authorization code or ID token.
   */
  async loginWithGoogle(
      codeOrToken: string,
      redirectUri?: string,
  ): Promise<AuthResponse> {
    const isToken =
        codeOrToken.startsWith("ey") && codeOrToken.split(".").length === 3;

    const payload = isToken
        ? { token: codeOrToken }
        : {
          code: codeOrToken,
          redirectUri: getGoogleRedirectUri(redirectUri),
        };

    return apiClient<AuthResponse>("/api/auth/google", {
      method: "POST",
      body: payload,
    }, AUTH_STRINGS.ERRORS.GOOGLE_AUTH_FAILED);
  },
};