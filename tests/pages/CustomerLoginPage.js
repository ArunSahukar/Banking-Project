export class CustomerLoginPage {
    /**
     * @param {import ('playwright').Page} page 
     */
    constructor(page){
        this.page = page;
        this.loginForm = page.locator('form').first();
        this.accountField = this.loginForm.locator('input[name="customer_id"]');
        this.passwordField = this.loginForm.locator('input[name="password"]');
        this.submitButton = this.loginForm.locator('input[type="submit"][name="login-btn"]');
    }

    async open() {
        await this.page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/customer_login.php');
    }

    async login(account, password) {
        await this.accountField.fill(account);
        await this.passwordField.fill(password);

        await Promise.all([
            this.page.waitForNavigation({ waitUntil: 'networkidle', timeout: 10000 }).catch(() => null),
            this.submitButton.click(),
        ]);
    }

    async isLoginSuccess() {
        const bodyText = await this.page.textContent('body');
        return /dashboard|welcome|logout|account/i.test(bodyText || '');
    }
}
