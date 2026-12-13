import { AUTH_STRINGS } from "@/constants/auth";

export function getEffectiveRedirectUri(): string {
  if (process.env.GOOGLE_REDIRECT_URI) return process.env.GOOGLE_REDIRECT_URI;

  if (typeof window !== "undefined") return `${window.location.origin}/login`;

  return "";
}

export function cleanUrlParams(url: URL): void {
  const paramsToRemove = [
    "code",
    "error",
    "state",
    "scope",
    "authuser",
    "prompt",
  ];

  paramsToRemove.forEach((param) => url.searchParams.delete(param));

  const newUrl = url.pathname + (url.search ? url.search : "");
  window.history.replaceState({}, "", newUrl);
}

export function getErrorMessage(errorParam: string): string {
  return errorParam === "access_denied"
    ? AUTH_STRINGS.ERRORS.GOOGLE_ACCESS_DENIED
    : AUTH_STRINGS.ERRORS.GOOGLE_AUTH_FAILED;
}

export function determineRedirectTarget(stateParam: string | null): string {
  if (!stateParam || !stateParam.startsWith("/")) return "/";

  if (["/login", "/registration"].includes(stateParam)) return "/";

  return stateParam;
}
