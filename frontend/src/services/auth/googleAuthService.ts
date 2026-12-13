import { AuthResponse } from "@/types/auth";
import { AUTH_STRINGS } from "@/constants/auth";
import { apiClient, ApiError } from "../fetchClient";

const GOOGLE_AUTH_ENDPOINT = "https://accounts.google.com/o/oauth2/v2/auth";

export function getGoogleRedirectUri(providedUri?: string): string {
  if (providedUri) return providedUri;
  if (process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI) {
    return process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI;
  }
  if (typeof window !== "undefined") {
    return `${window.location.origin}/login`;
  }
  return "";
}

export const googleAuthService = {
  getGoogleAuthUrl(redirectUri?: string, state?: string): string {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: getGoogleRedirectUri(redirectUri),
      response_type: "code",
      scope: "openid email",
      prompt: "select_account",
      access_type: "offline",
    });

    if (state) params.set("state", state);
    return `${GOOGLE_AUTH_ENDPOINT}?${params.toString()}`;
  },

  initiateGoogleAuth(redirectUri?: string, state?: string): void {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId) {
      throw new ApiError(AUTH_STRINGS.ERRORS.UNEXPECTED, 500);
    }
    // Redirects the browser
    window.location.href = this.getGoogleAuthUrl(redirectUri, state);
  },

  async loginWithGoogle(
    codeOrToken: string,
    redirectUri?: string,
  ): Promise<AuthResponse> {
    const isToken =
      codeOrToken.startsWith("ey") && codeOrToken.split(".").length === 3;
    const payload = isToken
      ? { token: codeOrToken }
      : { code: codeOrToken, redirectUri: getGoogleRedirectUri(redirectUri) };

    return apiClient<AuthResponse>(
      "/api/auth/google",
      {
        method: "POST",
        body: payload,
      },
      AUTH_STRINGS.ERRORS.GOOGLE_AUTH_FAILED,
    );
  },
};
