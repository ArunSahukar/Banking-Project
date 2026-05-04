export class StaffLoginPage {
    /**
     * @param {import ('playwright').Page} page 
     */
    constructor(page){
        this.page = page;
        this.staffIdTF = page.locator('input[name="staff_id"]');
        this.passwordTF = page.locator('input[name="password"]');
        this.loginBtn = page.locator('input[type="submit"][name="staff_login-btn"]');
    }

    async open() {
        await this.page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/staff_login.php');
    }

    async login(staffId, password) {
        await this.staffIdTF.fill(staffId);
        await this.passwordTF.fill(password);
        await Promise.all([
            this.page.waitForNavigation({ waitUntil: 'networkidle', timeout: 10000 }).catch(() => null),
            this.loginBtn.click(),
        ]);
    }
}
