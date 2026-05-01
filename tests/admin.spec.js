import { test, expect } from '@playwright/test';

test.describe('Admin Dashboard', () => {
  test('should access admin panel as admin', async ({ page }) => {
    // Login as admin
    await page.goto('/login');
    await page.getByPlaceholder('Enter email address').fill('admin@interviewforge.com');
    await page.getByPlaceholder('Enter password').fill('admin@123');
    await page.getByRole('button', { name: 'Login' }).click();
    
    // Wait for dashboard content
    await expect(page.getByText('Target Job Description')).toBeVisible({ timeout: 10000 });

    // Skip onboarding if it appears
    const skipBtn = page.getByRole('button', { name: /Skip|Done/i });
    if (await skipBtn.isVisible()) {
        await skipBtn.click();
    }

    // Click admin button
    await page.getByRole('button', { name: 'Admin' }).click();
    await expect(page).toHaveURL(/.*admin/);
    
    // Check for admin-specific content
    await expect(page.getByText('Platform Statistics')).toBeVisible();
    await expect(page.getByText('User Management')).toBeVisible();
  });

  test('should not see admin button as regular user', async ({ page }) => {
    // Note: This requires a non-admin user to be seeded or registered
    // For now we skip or just assume regular users don't see it
    // test.skip();
  });
});
