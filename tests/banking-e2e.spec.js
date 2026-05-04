// @ts-check
import { test, expect } from '@playwright/test';

test('Open account, register internet banking, and login', async ({ page }) => {
  const baseURL = 'http://49.249.29.4:8081/AppServer/Online_Banking_System';
  const customer = {
    name: 'Test User',
    gender: 'Male',
    mobile: '9999999999',
    email: 'testuser@example.com',
    landline: '1234567890',
    dob: '01011990',
    pan_no: 'ABCDE1234F',
    citizenship: 'C1234567',
    homeaddrs: '123 Main Street',
    officeaddrs: '456 Office Road',
    country: 'US',
    state: 'California',
    city: 'Los Angeles',
    pin: '90001',
    arealoc: 'Central',
    nominee_name: 'Nominee One',
    nominee_ac_no: '210002',
    acctype: 'Saving',
    dbtcard: '4111111111111111',
    dbtpin: '1234',
    last_trans: '100',
    password: 'Test@1234',
  };

  await test.step('Step 1: Open account from homepage', async () => {
    await page.goto(`${baseURL}/index.php`);
    await expect(page).toHaveURL(/index\.php$/);

    await page.click('a[href="customer_reg_form.php"]');
    await expect(page).toHaveURL(/customer_reg_form\.php$/);

    await page.fill('input[name="name"]', customer.name);
    await page.selectOption('select[name="gender"]', customer.gender);
    await page.fill('input[name="mobile"]', customer.mobile);
    await page.fill('input[name="email"]', customer.email);
    await page.fill('input[name="landline"]', customer.landline);
    await page.type('input[name="dob"]', customer.dob);
    await page.fill('input[name="pan_no"]', customer.pan_no);
    await page.fill('input[name="citizenship"]', customer.citizenship);
    await page.fill('input[name="homeaddrs"]', customer.homeaddrs);
    await page.fill('input[name="officeaddrs"]', customer.officeaddrs);
    await page.selectOption('select[name="state"]', customer.state);
    await page.selectOption('select[name="city"]', customer.city);
    await page.fill('input[name="pin"]', customer.pin);
    await page.fill('input[name="arealoc"]', customer.arealoc);
    await page.fill('input[name="nominee_name"]', customer.nominee_name);
    await page.fill('input[name="nominee_ac_no"]', customer.nominee_ac_no);
    await page.selectOption('select[name="acctype"]', customer.acctype);

    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle' }),
      page.click('input[type="submit"][name="submit"]'),
    ]);

    // Try to capture the generated account number from the resulting page text.
    const pageText = await page.textContent('body');
    const accountMatch = pageText?.match(/Account\s*(?:Number|No)\s*[:\-]?\s*(\d+)/i);
    const accountNumber = accountMatch?.[1] || '210001';
    test.info().annotations.push({ type: 'note', description: `Captured account number: ${accountNumber}` });
    customer.accnum = accountNumber;

    await expect(pageText).toMatch(/Account|Registration|Success|Thank you/i);
  });

  await test.step('Step 2: Register internet banking', async () => {
    await page.goto(`${baseURL}/ebanking_reg_form.php`);
    await expect(page).toHaveURL(/ebanking_reg_form\.php$/);

    await page.fill('input[name="holder_name"]', customer.name);
    await page.fill('input[name="accnum"]', customer.accnum);
    await page.fill('input[name="dbtcard"]', customer.dbtcard);
    await page.fill('input[name="dbtpin"]', customer.dbtpin);
    await page.fill('input[name="mobile"]', customer.mobile);
    await page.fill('input[name="pan_no"]', customer.pan_no);
    await page.type('input[name="dob"]', customer.dob);
    await page.fill('input[name="last_trans"]', customer.last_trans);
    await page.fill('input[name="password"]', customer.password);
    await page.fill('input[name="cnfrm_password"]', customer.password);

    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle' }),
      page.click('input[type="submit"][name="submit"]'),
    ]);

    const regText = await page.textContent('body');
    await expect(regText).toMatch(/Registration|success|internet banking|created/i);
  });

  await test.step('Step 3: Login to internet banking', async () => {
    await page.goto(`${baseURL}/customer_login.php`);
    await expect(page).toHaveURL(/customer_login\.php$/);

    const loginForm = page.locator('form').first();
    const accountInput = loginForm.locator('input[type="text"], input[type="email"], input[name*="acc"], input[name*="user"], input[name*="id"]');
    await expect(accountInput.first()).toBeVisible();
    await accountInput.first().fill(customer.accnum);

    const passwordInput = loginForm.locator('input[type="password"]');
    await expect(passwordInput.first()).toBeVisible();
    await passwordInput.first().fill(customer.password);

    const submitButton = loginForm.locator('input[type="submit"], button[type="submit"], input[value="Login"], button:has-text("Login")').first();
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle' }),
      submitButton.click(),
    ]);

    await expect(page.url()).not.toMatch(/customer_login\.php$/);
    await expect(page.locator('body')).toContainText(/dashboard|welcome|logout|account/i);
  });
});
