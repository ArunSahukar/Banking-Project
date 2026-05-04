export class ViewCustomerByAccountPage {
    /**
     * @param {import ('playwright').Page} page 
     */
    constructor(page){
        this.page = page;
        this.accountNoTF = page.locator('input[name="account_no"]');
        this.submitViewBtn = page.locator('input[type="submit"][name="submit_view"]');
    }

    async open() {
        await this.page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/view_customer_by_acc_no.php');
    }

    async searchByAccountNumber(accountNo) {
        await this.accountNoTF.fill(accountNo);
        await Promise.all([
            this.page.waitForNavigation({ waitUntil: 'networkidle', timeout: 10000 }).catch(() => null),
            this.submitViewBtn.click(),
        ]);
    }
}
