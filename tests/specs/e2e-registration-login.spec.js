// @ts-check
import { test, expect } from '@playwright/test';
import { loadData } from '../utils/dataLoader.js';
import { HomePage, AccountOpeningPage, InternetBankingRegistrationPage, CustomerLoginPage } from '../pages/index.js';

const baseURL = process.env.BASE_URL ?? 'http://49.249.29.4:8081/AppServer/Online_Banking_System';
const customers = loadData('./tests/data/customerData.json');

for (const customer of customers) {
  test(`E2E registration and login for ${customer.name}`, async ({ page }) => {
    const homePage = new HomePage(page);
    const accountOpeningPage = new AccountOpeningPage(page);
    const ebankingPage = new InternetBankingRegistrationPage(page);
    const customerLoginPage = new CustomerLoginPage(page);

    await homePage.open();
    await homePage.goToOpenAccount();
    await expect(page).toHaveURL(/customer_reg_form\.php$/);

    await accountOpeningPage.fillCustomerDetails(customer);
    await accountOpeningPage.submit();

    const confirmationText = await accountOpeningPage.getConfirmationText();
    await expect(confirmationText).toMatch(/Account|Registration|Success|Thank you/i);

    const accountNumber = await accountOpeningPage.extractAccountNumber();
    expect(accountNumber).toBeTruthy();
    customer.accnum = accountNumber;

    await ebankingPage.open();
    await expect(page).toHaveURL(/ebanking_reg_form\.php$/);

    await ebankingPage.fillRegistrationForm(customer);
    await ebankingPage.submit();

    const registrationText = await ebankingPage.getConfirmationText();
    await expect(registrationText).toMatch(/Registration|success|internet banking|created/i);

    await customerLoginPage.open();
    await expect(page).toHaveURL(/customer_login\.php$/);

    await customerLoginPage.login(customer.accnum, customer.password);
    const success = await customerLoginPage.isLoginSuccess();
    expect(success).toBeTruthy();
  });
}
