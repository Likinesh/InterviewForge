import { test, expect } from '@playwright/test';

test.describe('Interview Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('/login');
    await page.getByPlaceholder('Enter email address').fill('admin@interviewforge.com');
    await page.getByPlaceholder('Enter password').fill('admin@123');
    await page.getByRole('button', { name: 'Login' }).click();
    
    // Wait for dashboard content to appear
    await expect(page.getByText('Target Job Description')).toBeVisible({ timeout: 10000 });

    // Skip onboarding if it appears
    const skipBtn = page.getByRole('button', { name: /Skip|Done/i });
    if (await skipBtn.isVisible()) {
        await skipBtn.click();
    }
  });

  test('should see dashboard and report generator', async ({ page }) => {
    await expect(page.getByText('Target Job Description')).toBeVisible();
    await expect(page.getByText('Your Profile')).toBeVisible();
  });

  test('should validate form requirements', async ({ page }) => {
    const generateBtn = page.getByRole('button', { name: 'Generate Strategy' });
    
    // Check initial state (should be disabled if job description is empty)
    await expect(generateBtn).toBeDisabled();

    await page.getByPlaceholder(/Paste the full job description/).fill('Frontend Developer at TechCorp');
    
    // If user has a default profile, it might already be enabled now.
    // If not, we fill self-description too.
    const isEnabled = await generateBtn.isEnabled();
    if (!isEnabled) {
        await page.getByPlaceholder(/Briefly describe your experience/).fill('5 years of React experience');
    }
    
    await expect(generateBtn).toBeEnabled();
  });
});
