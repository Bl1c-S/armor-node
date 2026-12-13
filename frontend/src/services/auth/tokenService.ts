import { AuthResponse, AuthUser } from "@/types/auth";
import { apiClient } from "../fetchClient";

export const tokenService = {
  async refreshToken(token: string): Promise<AuthResponse> {
    return apiClient<AuthResponse>(
      "/api/auth/refresh",
      {
        method: "POST",
        body: { refreshToken: token },
      },
      "Failed to refresh token",
    );
  },

  async getCurrentUser(accessToken: string): Promise<AuthUser> {
    return apiClient<AuthUser>(
      "/api/users/me",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
      "Failed to fetch user profile",
    );
  },
};
