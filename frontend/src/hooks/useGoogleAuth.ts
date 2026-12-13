"use client";

import { useState, useCallback } from "react";
import { useAuth } from "@/context";
import { AUTH_STRINGS } from "@/constants/auth";
import { useLatestRef } from "./useLatestRef";
import { getGoogleRedirectUri } from "@/services/auth/googleAuthService";
import { useGoogleAuthRedirect } from "./auth/useGoogleAuthRedirect";

export interface UseGoogleAuthOptions {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

export function useGoogleAuth({
  onSuccess,
  onError,
}: UseGoogleAuthOptions = {}) {
  const { initiateGoogleAuth } = useAuth();
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const onSuccessRef = useLatestRef(onSuccess);
  const onErrorRef = useLatestRef(onError);

  useGoogleAuthRedirect({
    onSuccessRef,
    onErrorRef,
    onLoading: setIsGoogleLoading,
  });

  const handleGoogleLogin = useCallback(() => {
    try {
      setIsGoogleLoading(true);

      const returnUrl =
        typeof window !== "undefined" ? window.location.pathname : "/";

      initiateGoogleAuth(getGoogleRedirectUri(), returnUrl);
    } catch (err) {
      setIsGoogleLoading(false);
      const message =
        err instanceof Error
          ? err.message
          : AUTH_STRINGS.ERRORS.GOOGLE_AUTH_FAILED;
      onErrorRef.current?.(message);
    }
  }, [initiateGoogleAuth, onErrorRef]);

  return { handleGoogleLogin, isGoogleLoading };
}
