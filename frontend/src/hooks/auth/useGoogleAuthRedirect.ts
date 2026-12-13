import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context";
import { AUTH_STRINGS } from "@/constants/auth";
import {
  getEffectiveRedirectUri,
  cleanUrlParams,
  getErrorMessage,
  determineRedirectTarget,
} from "./googleAuthHelpers";

interface RedirectOptions {
  onSuccessRef: React.MutableRefObject<(() => void) | undefined>;
  onErrorRef: React.MutableRefObject<((error: string) => void) | undefined>;
  onLoading: (isLoading: boolean) => void;
}

export function useGoogleAuthRedirect({
  onSuccessRef,
  onErrorRef,
  onLoading,
}: RedirectOptions) {
  const router = useRouter();
  const { loginWithGoogle } = useAuth();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const url = new URL(window.location.href);
    const code = url.searchParams.get("code");
    const errorParam = url.searchParams.get("error");
    const stateParam = url.searchParams.get("state");

    if (!code && !errorParam) return;

    cleanUrlParams(url);

    if (errorParam) {
      onErrorRef.current?.(getErrorMessage(errorParam));
      return;
    }

    if (code) {
      let isMounted = true;
      onLoading(true);

      const processLogin = async () => {
        try {
          const result = await loginWithGoogle(code, getEffectiveRedirectUri());

          if (!isMounted) return;

          if (result.success) {
            if (onSuccessRef.current) {
              onSuccessRef.current();
            } else {
              router.push(determineRedirectTarget(stateParam));
            }
          } else {
            onErrorRef.current?.(
              result.error || AUTH_STRINGS.ERRORS.GOOGLE_AUTH_FAILED,
            );
          }
        } catch {
          if (isMounted)
            onErrorRef.current?.(AUTH_STRINGS.ERRORS.GOOGLE_AUTH_FAILED);
        } finally {
          if (isMounted) onLoading(false);
        }
      };

      processLogin();

      return () => {
        isMounted = false;
      };
    }
  }, [loginWithGoogle, router, onErrorRef, onSuccessRef, onLoading]);
}
