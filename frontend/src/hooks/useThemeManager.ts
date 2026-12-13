import { useEffect, useSyncExternalStore } from "react";
import { setCookie } from "@/utils/cookies";
import {
    ThemeMode,
    THEMES,
    THEME_COOKIE_NAME,
    THEME_CHANGE_EVENT,
    DEFAULT_THEME,
} from "@/types/theme";

import {
    getStoredTheme,
    subscribeTheme,
    applyTheme,
} from "@/utils/theme";

export function useThemeManager() {
    // 1. Manage the external store subscription
    const theme = useSyncExternalStore(
        subscribeTheme,
        getStoredTheme,
        () => DEFAULT_THEME
    );

    // 2. Handle side-effects (DOM application & System media queries)
    useEffect(() => {
        applyTheme(theme);

        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleSystemChange = () => {
            if (getStoredTheme() === THEMES.SYSTEM) {
                applyTheme(THEMES.SYSTEM);
            }
        };

        mediaQuery.addEventListener("change", handleSystemChange);
        return () => mediaQuery.removeEventListener("change", handleSystemChange);
    }, [theme]);

    // 3. Provide a clean update method
    const handleSelectTheme = (mode: ThemeMode) => {
        try {
            setCookie(THEME_COOKIE_NAME, mode);
            localStorage.setItem(THEME_COOKIE_NAME, mode);
        } catch {
            console.error("Failed to set theme cookie or local storage");
        }
        applyTheme(mode);
        window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
    };

    return {
        theme,
        setTheme: handleSelectTheme,
    };
}