export class DebitCardApplicationPage {
    /**
     * @param {import ('playwright').Page} page 
     */
    constructor(page){
        this.page = page;
        this.holderNameTF = page.locator('input[name="holder_name"]');
        this.dobTF = page.locator('input[name="dob"]');
        this.panTF = page.locator('input[name="pan"]');
        this.mobileTF = page.locator('input[name="mob"]');
        this.accNoTF = page.locator('input[name="acc_no"]');
        this.submitBtn = page.locator('input[type="submit"][name="dbt_crd_submit"]');
    }

    async open() {
        await this.page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/debit_card_form.php');
    }

    async fillDebitCardDetails(details) {
        await this.holderNameTF.fill(details.name);
        await this.dobTF.fill(details.dob);
        await this.panTF.fill(details.pan);
        await this.mobileTF.fill(details.mobile);
        await this.accNoTF.fill(details.accnum);
    }

    async submit() {
        await Promise.all([
            this.page.waitForNavigation({ waitUntil: 'networkidle', timeout: 10000 }).catch(() => null),
            this.submitBtn.click(),
        ]);
    }
}
