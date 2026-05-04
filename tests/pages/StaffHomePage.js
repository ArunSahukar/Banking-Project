export class StaffHomePage {
    /**
     * @param {import ('playwright').Page} page 
     */
    constructor(page){
        this.page = page;
        this.viewActiveCustomersBtn = page.locator('input[name="viewdet"]');
        this.viewCustomerByAccountBtn = page.locator('input[name="view_cust_by_ac"]');
        this.approvePendingAccountBtn = page.locator('input[name="apprvac"]');
        this.deleteCustomerBtn = page.locator('input[name="del_cust"]');
        this.creditCustomerAccountBtn = page.locator('input[name="credit_cust_ac"]');
    }

    async open() {
        await this.page.goto('http://49.249.29.4:8081/AppServer/Online_Banking_System/staff_profile.php');
    }

    async clickViewActiveCustomers() {
        await this.viewActiveCustomersBtn.click();
    }

    async clickViewCustomerByAccount() {
        await this.viewCustomerByAccountBtn.click();
    }

    async clickApprovePendingAccount() {
        await this.approvePendingAccountBtn.click();
    }

    async clickDeleteCustomer() {
        await this.deleteCustomerBtn.click();
    }

    async clickCreditCustomerAccount() {
        await this.creditCustomerAccountBtn.click();
    }
}
