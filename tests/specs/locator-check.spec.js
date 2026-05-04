// @ts-check
import { test, expect } from '@playwright/test';
import { HomePage, AccountOpeningPage, InternetBankingRegistrationPage, CustomerLoginPage, StaffLoginPage, StaffHomePage, DebitCardApplicationPage, DeleteCustomerPage, ViewCustomerByAccountPage } from '../pages/index.js';

test('Check locators for all POM pages', async ({ page }) => {
  // HomePage
  await page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/index.php');
  const homePage = new HomePage(page);
  expect.soft(homePage.openAccountLink).toHaveCount(1);
  expect.soft(homePage.internetBankingRegisterLink).toHaveCount(1);
  expect.soft(homePage.internetBankingLoginLink).toHaveCount(1);
  expect.soft(homePage.debitCardApplicationLink).toHaveCount(1);
  expect.soft(homePage.staffLoginLink).toHaveCount(1);

  // AccountOpeningPage
  await page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/customer_reg_form.php');
  const accountOpeningPage = new AccountOpeningPage(page);
  expect.soft(accountOpeningPage.nameTF).toHaveCount(1);
  expect.soft(accountOpeningPage.genderDD).toHaveCount(1);
  expect.soft(accountOpeningPage.mobileTF).toHaveCount(1);
  expect.soft(accountOpeningPage.emailTF).toHaveCount(1);
  expect.soft(accountOpeningPage.landlineTF).toHaveCount(1);
  expect.soft(accountOpeningPage.dobTF).toHaveCount(1);
  expect.soft(accountOpeningPage.panTF).toHaveCount(1);
  expect.soft(accountOpeningPage.citizenshipTF).toHaveCount(1);
  expect.soft(accountOpeningPage.homeAddrTF).toHaveCount(1);
  expect.soft(accountOpeningPage.officeAddrTF).toHaveCount(1);
  expect.soft(accountOpeningPage.stateDD).toHaveCount(1);
  expect.soft(accountOpeningPage.cityDD).toHaveCount(1);
  expect.soft(accountOpeningPage.pinTF).toHaveCount(1);
  expect.soft(accountOpeningPage.areaLocTF).toHaveCount(1);
  expect.soft(accountOpeningPage.nomineeNameTF).toHaveCount(1);
  expect.soft(accountOpeningPage.nomineeAccTF).toHaveCount(1);
  expect.soft(accountOpeningPage.accTypeDD).toHaveCount(1);
  expect.soft(accountOpeningPage.submitBtn).toHaveCount(1);

  // InternetBankingRegistrationPage
  await page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/ebanking_reg_form.php');
  const ebankingPage = new InternetBankingRegistrationPage(page);
  expect.soft(ebankingPage.holderNameTF).toHaveCount(1);
  expect.soft(ebankingPage.accNumTF).toHaveCount(1);
  expect.soft(ebankingPage.dbtCardTF).toHaveCount(1);
  expect.soft(ebankingPage.dbtPinTF).toHaveCount(1);
  expect.soft(ebankingPage.mobileTF).toHaveCount(1);
  expect.soft(ebankingPage.panTF).toHaveCount(1);
  expect.soft(ebankingPage.dobTF).toHaveCount(1);
  expect.soft(ebankingPage.lastTransTF).toHaveCount(1);
  expect.soft(ebankingPage.passwordTF).toHaveCount(1);
  expect.soft(ebankingPage.confirmPasswordTF).toHaveCount(1);
  expect.soft(ebankingPage.submitBtn).toHaveCount(1);

  // CustomerLoginPage
  await page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/customer_login.php');
  const customerLoginPage = new CustomerLoginPage(page);
  expect.soft(customerLoginPage.loginForm).toHaveCount(1);
  expect.soft(customerLoginPage.accountField).toHaveCount(1);
  expect.soft(customerLoginPage.passwordField).toHaveCount(1);
  expect.soft(customerLoginPage.submitButton).toHaveCount(1);

  // StaffLoginPage
  await page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/staff_login.php');
  const staffLoginPage = new StaffLoginPage(page);
  expect.soft(staffLoginPage.staffIdTF).toHaveCount(1);
  expect.soft(staffLoginPage.passwordTF).toHaveCount(1);
  expect.soft(staffLoginPage.loginBtn).toHaveCount(1);

  // StaffHomePage - may require login
  await page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/staff_profile.php');
  const staffHomePage = new StaffHomePage(page);
  expect.soft(staffHomePage.viewActiveCustomersBtn).toHaveCount(1);
  expect.soft(staffHomePage.viewCustomerByAccountBtn).toHaveCount(1);
  expect.soft(staffHomePage.approvePendingAccountBtn).toHaveCount(1);
  expect.soft(staffHomePage.deleteCustomerBtn).toHaveCount(1);
  expect.soft(staffHomePage.creditCustomerAccountBtn).toHaveCount(1);

  // DebitCardApplicationPage
  await page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/debit_card_form.php');
  const debitCardPage = new DebitCardApplicationPage(page);
  expect.soft(debitCardPage.holderNameTF).toHaveCount(1);
  expect.soft(debitCardPage.dobTF).toHaveCount(1);
  expect.soft(debitCardPage.panTF).toHaveCount(1);
  expect.soft(debitCardPage.mobileTF).toHaveCount(1);
  expect.soft(debitCardPage.accNoTF).toHaveCount(1);
  expect.soft(debitCardPage.submitBtn).toHaveCount(1);

  // DeleteCustomerPage - may require login
  await page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/delete_customer.php');
  const deleteCustomerPage = new DeleteCustomerPage(page);
  expect.soft(deleteCustomerPage.custAcNoTF).toHaveCount(1);
  expect.soft(deleteCustomerPage.custAcIdTF).toHaveCount(1);
  expect.soft(deleteCustomerPage.reasonTF).toHaveCount(1);
  expect.soft(deleteCustomerPage.deleteBtn).toHaveCount(1);

  // ViewCustomerByAccountPage - may require login
  await page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/view_customer_by_acc_no.php');
  const viewCustomerPage = new ViewCustomerByAccountPage(page);
  expect.soft(viewCustomerPage.accountNoTF).toHaveCount(1);
  expect.soft(viewCustomerPage.submitViewBtn).toHaveCount(1);
});