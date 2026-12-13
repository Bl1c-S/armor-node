import { test, expect } from '@playwright/test';

test.describe('Authentication & Google Authorization', () => {
  test.describe('Login Page', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/login');
    });

    test('should render email and password inputs and Google continue button', async ({ page }) => {
      await expect(page.locator('#auth-email-input')).toBeVisible();
      await expect(page.locator('#auth-password-input')).toBeVisible();
      await expect(page.getByRole('button', { name: /continue with google/i })).toBeVisible();
    });

    test('should initiate Google OAuth redirect on click', async ({ page }) => {
      const googleBtn = page.getByRole('button', { name: /continue with google/i });
      
      const [request] = await Promise.all([
        page.waitForRequest((req) => req.url().includes('accounts.google.com')),
        googleBtn.click(),
      ]);

      const url = new URL(request.url());
      expect(url.origin).toBe('https://accounts.google.com');
      expect(url.searchParams.get('client_id')).toBeTruthy();
      expect(url.searchParams.get('response_type')).toBe('code');
      expect(url.searchParams.get('scope')).toContain('openid');
    });

    test('should handle Google access denied callback query parameter', async ({ page }) => {
      await page.goto('/login?error=access_denied');

      const errorAlert = page.locator('[role="alert"]:not(#__next-route-announcer__)');
      await expect(errorAlert).toBeVisible();
      await expect(errorAlert).toContainText(/Google sign-in was canceled or access was denied/i);

      // Verify the error parameter was sanitized from the URL
      expect(page.url()).not.toContain('error=access_denied');
    });
  });

  test.describe('Registration Page', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/registration');
    });

    test('should render registration inputs and Google continue button', async ({ page }) => {
      await expect(page.locator('#auth-email-input')).toBeVisible();
      await expect(page.locator('#auth-password-input')).toBeVisible();
      await expect(page.locator('#auth-confirm-password-input')).toBeVisible();
      await expect(page.getByRole('button', { name: /continue with google/i })).toBeVisible();
    });

    test('should initiate Google OAuth redirect on click', async ({ page }) => {
      const googleBtn = page.getByRole('button', { name: /continue with google/i });

      const [request] = await Promise.all([
        page.waitForRequest((req) => req.url().includes('accounts.google.com')),
        googleBtn.click(),
      ]);

      const url = new URL(request.url());
      expect(url.origin).toBe('https://accounts.google.com');
      expect(url.searchParams.get('client_id')).toBeTruthy();
      expect(url.searchParams.get('response_type')).toBe('code');
      expect(url.searchParams.get('scope')).toContain('openid');
    });

    test('should handle Google access denied callback query parameter', async ({ page }) => {
      await page.goto('/registration?error=access_denied');

      const errorAlert = page.locator('[role="alert"]:not(#__next-route-announcer__)');
      await expect(errorAlert).toBeVisible();
      await expect(errorAlert).toContainText(/Google sign-in was canceled or access was denied/i);

      // Verify the error parameter was sanitized from the URL
      expect(page.url()).not.toContain('error=access_denied');
    });
  });
});
