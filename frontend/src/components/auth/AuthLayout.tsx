"use client";

import React from "react";
import Link from "next/link";
import { AUTH_CARD_STYLES } from "@/constants";
import { GoogleAuthButton } from "./GoogleAuthButton";

interface AuthLayoutProps {
  heading: string;
  error: string | null;
  children: React.ReactNode;
  onGoogleLogin: () => void;
  isGoogleLoading: boolean;
  isActionDisabled: boolean;
  footerText: string;
  footerLinkHref: string;
  footerLinkText: string;
}

export function AuthLayout({
  heading,
  error,
  children,
  onGoogleLogin,
  isGoogleLoading,
  isActionDisabled,
  footerText,
  footerLinkHref,
  footerLinkText,
}: AuthLayoutProps) {
  return (
    <div className="w-100 max-w-full mx-auto">
      <div className="text-center mb-8">
        <Link href="/" className="inline-block transition-opacity hover:opacity-80">
          <h1 className="text-2xl font-light text-foreground flex items-center justify-center gap-2 flex-wrap">
            {heading}{" "}
            <span className="font-black tracking-wider text-foreground">
              ARMOR<span className="text-primary">NODE</span>
            </span>
          </h1>
        </Link>
      </div>

      <div className={AUTH_CARD_STYLES}>
        {error && (
          <div
            role="alert"
            className="mb-4 p-3 rounded-md bg-destructive/10 border border-destructive/20 text-destructive text-sm font-medium flex items-start gap-2.5"
          >
            <span className="leading-snug">{error}</span>
          </div>
        )}

        {children}

        <GoogleAuthButton
          onClick={onGoogleLogin}
          isLoading={isGoogleLoading}
          disabled={isActionDisabled}
        />
      </div>

      <div className="mt-6 text-center">
        <p className="text-sm border border-card-border bg-card/50 rounded-md p-4 text-foreground shadow-sm">
          {footerText}{" "}
          <Link
            href={footerLinkHref}
            className="text-primary hover:underline font-semibold"
          >
            {footerLinkText}
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
