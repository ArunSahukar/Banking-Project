export class HomePage {
    /**
     * @param {import ('playwright').Page} page 
     */
    constructor(page){
        this.page = page;
        this.openAccountLink = page.locator('a[href="customer_reg_form.php"]');
        this.internetBankingRegisterLink = page.locator('a[href="ebanking_reg_form.php"]');
        this.internetBankingLoginLink = page.locator('a[href="customer_login.php"]');
        this.debitCardApplicationLink = page.locator('a[href="debit_card_form.php"]');
        this.staffLoginLink = page.locator('a[href="staff_login.php"]');
    }

    async open() {
        await this.page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/index.php');
    }

    async goToOpenAccount() {
        await this.openAccountLink.click();
    }

    async goToInternetBankingRegister() {
        await this.internetBankingRegisterLink.click();
    }

    async goToInternetBankingLogin() {
        await this.internetBankingLoginLink.click();
    }

    async goToDebitCardApplication() {
        await this.debitCardApplicationLink.click();
    }

    async goToStaffLogin() {
        await this.staffLoginLink.click();
    }
}
