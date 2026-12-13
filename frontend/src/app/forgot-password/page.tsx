import React from "react";
import Link from "next/link";
import {
  AUTH_STRINGS,
  AUTH_INPUT_STYLES,
  AUTH_SUBMIT_BUTTON_STYLES,
  AUTH_CARD_STYLES,
} from "@/constants";

export default function ForgotPasswordPage() {
  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <main className="flex-1 flex items-center justify-center page-container py-16">
        <div className="w-[400px] max-w-full mx-auto">
          <div className="text-center mb-8">
            <Link href="/" className="inline-block transition-opacity hover:opacity-80">
              <h1 className="text-2xl font-light text-foreground flex items-center justify-center gap-2 flex-wrap">
                Reset Password{" "}
                <span className="font-black tracking-wider text-foreground">
                  ARMOR<span className="text-primary">NODE</span>
                </span>
              </h1>
            </Link>
          </div>

          <div className={AUTH_CARD_STYLES}>
            <p className="text-sm text-muted-foreground mb-4">
              Enter your email address and we will send you instructions to reset your password.
            </p>

            <form className="space-y-4">
              <div>
                <label
                  htmlFor="reset-email-input"
                  className="block text-sm font-semibold text-foreground mb-1.5"
                >
                  {AUTH_STRINGS.LABELS.EMAIL}
                </label>
                <input
                  id="reset-email-input"
                  type="email"
                  required
                  autoFocus
                  placeholder={AUTH_STRINGS.PLACEHOLDERS.EMAIL}
                  className={AUTH_INPUT_STYLES}
                />
              </div>

              <button type="submit" className={AUTH_SUBMIT_BUTTON_STYLES}>
                Send Reset Link
              </button>
            </form>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm border border-card-border bg-card/50 rounded-md p-4 text-foreground shadow-sm">
              Remember your password?{" "}
              <Link
                href="/login"
                className="text-primary hover:underline font-semibold"
              >
                {AUTH_STRINGS.LINKS.SIGN_IN}
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
