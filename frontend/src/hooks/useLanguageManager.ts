import { useEffect, useSyncExternalStore } from "react";
import { setCookie } from "@/utils/cookies";
import {
    LanguageCode,
    LG_COOKIE,
    LG_EVENT,
    LG_DEFAULT,
} from "@/types/i18n";
import {
    getStoredLanguage,
    subscribeLanguage,
    applyLanguage,
} from "@/utils/i18n";

export function useLanguageManager() {
    const currentLanguage = useSyncExternalStore(
        subscribeLanguage,
        getStoredLanguage,
        () => LG_DEFAULT
    );

    useEffect(() => {
        applyLanguage(currentLanguage);
    }, [currentLanguage]);

    const setLanguage = (code: LanguageCode) => {
        try {
            setCookie(LG_COOKIE, code);
            localStorage.setItem(LG_COOKIE, code);
        } catch {
            console.error("Failed to set language cookie or local storage");
        }

        applyLanguage(code);
        window.dispatchEvent(new Event(LG_EVENT));
    };

    return {
        currentLanguage,
        setLanguage,
    };
}