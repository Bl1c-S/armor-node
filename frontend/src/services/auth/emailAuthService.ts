import {
    AuthResponse,
    LoginCredentials,
    RegisterCredentials,
} from "@/types/auth";
import { AUTH_STRINGS } from "@/constants/auth";
import { apiClient } from "../fetchClient";

export const emailAuthService = {
    async register(credentials: RegisterCredentials): Promise<AuthResponse> {
        return apiClient<AuthResponse>(
            "/api/auth/register",
            {
                method: "POST",
                body: credentials,
            },
            AUTH_STRINGS.ERRORS.REGISTER_FAILED,
        );
    },

    async login(credentials: LoginCredentials): Promise<AuthResponse> {
        return apiClient<AuthResponse>(
            "/api/auth/login",
            {
                method: "POST",
                body: credentials,
            },
            AUTH_STRINGS.ERRORS.LOGIN_FAILED,
        );
    },
};
