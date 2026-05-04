// @ts-check
import { test, expect } from '@playwright/test';

test('Banking app login with valid credentials', async ({ page }) => {
  await page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/');

  // Open staff login page from home page link
  await page.click('a[href="staff_login.php"]');
  await expect(page).toHaveURL(/staff_login\.php/);

  // Enter valid login credentials
  await page.fill('input[name="staff_id"]', '210001');
  await page.fill('input[name="password"]', 'password');

  // Submit login form
  await Promise.all([
    page.waitForNavigation(),
    page.click('input[name="staff_login-btn"]'),
  ]);

  // Verify successful login by checking that the form is gone
  await expect(page.locator('input[name="staff_id"]')).toHaveCount(0);
});
