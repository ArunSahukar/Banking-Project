export class DeleteCustomerPage {
    /**
     * @param {import ('playwright').Page} page 
     */
    constructor(page){
        this.page = page;
        this.custAcNoTF = page.locator('input[name="Cust_ac_no"]');
        this.custAcIdTF = page.locator('input[name="Cust_ac_Id"]');
        this.reasonTF = page.locator('input[name="reason"]');
        this.deleteBtn = page.locator('input[type="submit"][name="delete"]');
    }

    async open() {
        await this.page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/delete_customer.php');
    }

    async deleteCustomer(accountNo, customerId, reason) {
        await this.custAcNoTF.fill(accountNo);
        await this.custAcIdTF.fill(customerId);
        await this.reasonTF.fill(reason);
        await Promise.all([
            this.page.waitForNavigation({ waitUntil: 'networkidle', timeout: 10000 }).catch(() => null),
            this.deleteBtn.click(),
        ]);
    }
}
