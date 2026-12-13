"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context";
import { useGoogleAuth } from "@/hooks";
import {
  AUTH_STRINGS,
  AUTH_INPUT_STYLES,
  AUTH_SUBMIT_BUTTON_STYLES,
} from "@/constants";
import { AuthLayout } from "./AuthLayout";

interface LoginFormProps {
  onSuccess?: () => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const { handleGoogleLogin, isGoogleLoading } = useGoogleAuth({
    onSuccess,
    onError: (err) => setError(err),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError(AUTH_STRINGS.ERRORS.FILL_ALL_FIELDS);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await login({ email, password });
      if (result.success) {
        if (onSuccess) {
          onSuccess();
        } else {
          router.push("/");
        }
        return;
      }
      setError(result.error || AUTH_STRINGS.ERRORS.LOGIN_FAILED);
    } catch {
      setError(AUTH_STRINGS.ERRORS.UNEXPECTED);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isActionDisabled = isSubmitting || isGoogleLoading;

  return (
    <AuthLayout
      heading={AUTH_STRINGS.BRAND.SIGN_IN_HEADING}
      error={error}
      onGoogleLogin={handleGoogleLogin}
      isGoogleLoading={isGoogleLoading}
      isActionDisabled={isActionDisabled}
      footerText={AUTH_STRINGS.LINKS.NEW_TO_ARMORNODE}
      footerLinkHref="/registration"
      footerLinkText={AUTH_STRINGS.LINKS.CREATE_ACCOUNT}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="auth-email-input"
            className="block text-sm font-semibold text-foreground mb-1.5"
          >
            {AUTH_STRINGS.LABELS.EMAIL}
          </label>
          <input
            id="auth-email-input"
            type="email"
            required
            autoFocus
            autoComplete="email"
            placeholder={AUTH_STRINGS.PLACEHOLDERS.EMAIL}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isActionDisabled}
            className={AUTH_INPUT_STYLES}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="auth-password-input"
              className="block text-sm font-semibold text-foreground"
            >
              {AUTH_STRINGS.LABELS.PASSWORD}
            </label>
            <Link
              href="/forgot-password"
              prefetch={false}
              className="text-xs text-primary hover:underline"
            >
              {AUTH_STRINGS.LINKS.FORGOT_PASSWORD}
            </Link>
          </div>
          <input
            id="auth-password-input"
            type="password"
            required
            autoComplete="current-password"
            placeholder={AUTH_STRINGS.PLACEHOLDERS.PASSWORD}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isActionDisabled}
            className={AUTH_INPUT_STYLES}
          />
        </div>

        <button
          type="submit"
          disabled={isActionDisabled}
          className={AUTH_SUBMIT_BUTTON_STYLES}
        >
          {isSubmitting
            ? AUTH_STRINGS.BUTTONS.SIGNING_IN
            : AUTH_STRINGS.BUTTONS.SUBMIT_LOGIN}
        </button>
      </form>
    </AuthLayout>
  );
}
