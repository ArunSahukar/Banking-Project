export class InternetBankingRegistrationPage {
    /**
     * @param {import ('playwright').Page} page 
     */
    constructor(page){
        this.page = page;
        this.holderNameTF = page.locator('input[name="holder_name"]');
        this.accNumTF = page.locator('input[name="accnum"]');
        this.dbtCardTF = page.locator('input[name="dbtcard"]');
        this.dbtPinTF = page.locator('input[name="dbtpin"]');
        this.mobileTF = page.locator('input[name="mobile"]');
        this.panTF = page.locator('input[name="pan_no"]');
        this.dobTF = page.locator('input[name="dob"]');
        this.lastTransTF = page.locator('input[name="last_trans"]');
        this.passwordTF = page.locator('input[name="password"]');
        this.confirmPasswordTF = page.locator('input[name="cnfrm_password"]');
        this.submitBtn = page.locator('input[type="submit"][name="submit"]');
    }

    async open() {
        await this.page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/ebanking_reg_form.php');
    }

    async fillRegistrationForm(customer) {
        await this.holderNameTF.fill(customer.name);
        await this.accNumTF.fill(customer.accnum);
        await this.dbtCardTF.fill(customer.dbtcard);
        await this.dbtPinTF.fill(customer.dbtpin);
        await this.mobileTF.fill(customer.mobile);
        await this.panTF.fill(customer.pan_no);
        await this.dobTF.fill(customer.dob);
        await this.lastTransTF.fill(customer.last_trans);
        await this.passwordTF.fill(customer.password);
        await this.confirmPasswordTF.fill(customer.password);
    }

    async submit() {
        await Promise.all([
            this.page.waitForNavigation({ waitUntil: 'networkidle', timeout: 10000 }).catch(() => null),
            this.submitBtn.click(),
        ]);
    }

    async getConfirmationText() {
        return await this.page.textContent('body');
    }
}
