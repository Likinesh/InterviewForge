import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('should load landing page', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/InterviewForge/);
    await expect(page.getByText('Ace Your Next Interview')).toBeVisible();
  });

  test('should navigate to login and see form', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /Log In|Get Started/ }).first().click();
    await expect(page).toHaveURL(/.*login/);
    await expect(page.getByPlaceholder('Enter email address')).toBeVisible();
    await expect(page.getByPlaceholder('Enter password')).toBeVisible();
  });

  test('should show error on invalid login', async ({ page }) => {
    await page.goto('/login');
    await page.getByPlaceholder('Enter email address').fill('invalid@example.com');
    await page.getByPlaceholder('Enter password').fill('wrongpassword');
    await page.getByRole('button', { name: 'Login' }).click();
    
    // Check for toast notification or error message
    // Note: react-hot-toast creates a div with role status usually
    await expect(page.getByText(/Invalid/i)).toBeVisible();
  });
});
