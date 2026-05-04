export class AccountOpeningPage {
    /**
     * @param {import ('playwright').Page} page 
     */
    constructor(page){
        this.page = page;
        this.nameTF = page.locator('input[name="name"]');
        this.genderDD = page.locator('select[name="gender"]');
        this.mobileTF = page.locator('input[name="mobile"]');
        this.emailTF = page.locator('input[name="email"]');
        this.landlineTF = page.locator('input[name="landline"]');
        this.dobTF = page.locator('input[name="dob"]');
        this.panTF = page.locator('input[name="pan_no"]');
        this.citizenshipTF = page.locator('input[name="citizenship"]');
        this.homeAddrTF = page.locator('input[name="homeaddrs"]');
        this.officeAddrTF = page.locator('input[name="officeaddrs"]');
        this.stateDD = page.locator('select[name="state"]');
        this.cityDD = page.locator('select[name="city"]');
        this.pinTF = page.locator('input[name="pin"]');
        this.areaLocTF = page.locator('input[name="arealoc"]');
        this.nomineeNameTF = page.locator('input[name="nominee_name"]');
        this.nomineeAccTF = page.locator('input[name="nominee_ac_no"]');
        this.accTypeDD = page.locator('select[name="acctype"]');
        this.submitBtn = page.locator('input[type="submit"][name="submit"]');
    }

    async open() {
        await this.page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/customer_reg_form.php');
    }

    async fillCustomerDetails(customer) {
        await this.nameTF.fill(customer.name);
        await this.genderDD.selectOption(customer.gender);
        await this.mobileTF.fill(customer.mobile);
        await this.emailTF.fill(customer.email);
        await this.landlineTF.fill(customer.landline);
        await this.dobTF.fill(customer.dob);
        await this.panTF.fill(customer.pan_no);
        await this.citizenshipTF.fill(customer.citizenship);
        await this.homeAddrTF.fill(customer.homeaddrs);
        await this.officeAddrTF.fill(customer.officeaddrs);
        await this.stateDD.selectOption(customer.state);
        await this.cityDD.selectOption(customer.city);
        await this.pinTF.fill(customer.pin);
        await this.areaLocTF.fill(customer.arealoc);
        await this.nomineeNameTF.fill(customer.nominee_name);
        await this.nomineeAccTF.fill(customer.nominee_ac_no);
        await this.accTypeDD.selectOption(customer.acctype);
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

    async extractAccountNumber() {
        const text = await this.getConfirmationText();
        const match = text?.match(/Account\s*(?:Number|No)\s*[:\-]?\s*(\d+)/i);
        return match?.[1];
    }
}
