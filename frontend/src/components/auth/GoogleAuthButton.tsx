"use client";

import React from "react";
import { AUTH_STRINGS, AUTH_GOOGLE_BUTTON_STYLES } from "@/constants";
import { IconGoogle } from "@/components/ui";

export interface GoogleAuthButtonProps {
  onClick: () => void;
  isLoading?: boolean;
  disabled?: boolean;
  showDivider?: boolean;
  className?: string;
}

export function GoogleAuthButton({
  onClick,
  isLoading = false,
  disabled = false,
  showDivider = true,
  className = "",
}: GoogleAuthButtonProps) {
  return (
    <>
      {showDivider && (
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-card-border" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-card text-muted-foreground text-xs font-semibold uppercase tracking-widest">
              {AUTH_STRINGS.OAUTH.DIVIDER_OR}
            </span>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={onClick}
        disabled={disabled || isLoading}
        className={`${AUTH_GOOGLE_BUTTON_STYLES} ${className}`.trim()}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="w-4 h-4 animate-spin text-current"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>{AUTH_STRINGS.OAUTH.GOOGLE_SIGNING_IN}</span>
          </span>
        ) : (
          <>
            <IconGoogle className="w-4 h-4" />
            <span>{AUTH_STRINGS.OAUTH.GOOGLE_CONTINUE}</span>
          </>
        )}
      </button>
    </>
  );
}
