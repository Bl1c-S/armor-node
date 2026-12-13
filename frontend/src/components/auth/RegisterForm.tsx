"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context";
import { useGoogleAuth } from "@/hooks";
import {
  AUTH_STRINGS,
  AUTH_INPUT_STYLES,
  AUTH_SUBMIT_BUTTON_STYLES,
} from "@/constants";
import { AuthLayout } from "./AuthLayout";

interface RegisterFormProps {
  onSuccess?: () => void;
}

export function RegisterForm({ onSuccess }: RegisterFormProps) {
  const { register } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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

    if (!email || !password || !confirmPassword) {
      setError(AUTH_STRINGS.ERRORS.FILL_ALL_FIELDS);
      return;
    }

    if (password !== confirmPassword) {
      setError(AUTH_STRINGS.ERRORS.PASSWORDS_DONT_MATCH);
      return;
    }

    if (password.length < 8) {
      setError(AUTH_STRINGS.ERRORS.PASSWORD_MIN_LENGTH);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await register({ email, password });
      if (result.success) {
        if (onSuccess) {
          onSuccess();
        } else {
          router.push("/");
        }
        return;
      }
      setError(result.error || AUTH_STRINGS.ERRORS.REGISTER_FAILED);
    } catch {
      setError(AUTH_STRINGS.ERRORS.UNEXPECTED);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isActionDisabled = isSubmitting || isGoogleLoading;

  return (
    <AuthLayout
      heading={AUTH_STRINGS.BRAND.SIGN_UP_HEADING}
      error={error}
      onGoogleLogin={handleGoogleLogin}
      isGoogleLoading={isGoogleLoading}
      isActionDisabled={isActionDisabled}
      footerText={AUTH_STRINGS.LINKS.ALREADY_HAVE_ACCOUNT}
      footerLinkHref="/login"
      footerLinkText={AUTH_STRINGS.LINKS.SIGN_IN}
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
          <label
            htmlFor="auth-password-input"
            className="block text-sm font-semibold text-foreground mb-1.5"
          >
            {AUTH_STRINGS.LABELS.PASSWORD}
          </label>
          <input
            id="auth-password-input"
            type="password"
            required
            autoComplete="new-password"
            placeholder={AUTH_STRINGS.PLACEHOLDERS.PASSWORD}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isActionDisabled}
            className={AUTH_INPUT_STYLES}
          />
        </div>

        <div>
          <label
            htmlFor="auth-confirm-password-input"
            className="block text-sm font-semibold text-foreground mb-1.5"
          >
            {AUTH_STRINGS.LABELS.CONFIRM_PASSWORD}
          </label>
          <input
            id="auth-confirm-password-input"
            type="password"
            required
            autoComplete="new-password"
            placeholder={AUTH_STRINGS.PLACEHOLDERS.PASSWORD}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={isActionDisabled}
            className={AUTH_INPUT_STYLES}
          />
          <p className="mt-2 text-[11px] text-muted-foreground leading-relaxed">
            {AUTH_STRINGS.HINTS.PASSWORD_REQUIREMENTS}
          </p>
        </div>

        <button
          type="submit"
          disabled={isActionDisabled}
          className={AUTH_SUBMIT_BUTTON_STYLES}
        >
          {isSubmitting
            ? AUTH_STRINGS.BUTTONS.CREATING_ACCOUNT
            : AUTH_STRINGS.BUTTONS.SUBMIT_REGISTER}
        </button>
      </form>
    </AuthLayout>
  );
}
