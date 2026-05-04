import { ExcelUtility } from '../utilities/ExcelUtility';

export class CreateAccountPage{
    /**
     * @param {import ('playwright').Page} page 
     */
    constructor(page){
        this.page = page;
        this.userMenuLink = page.locator("#menuUserLink");
        this.createAccLink = page.locator("//a[.='CREATE NEW ACCOUNT']")
        this.userNameTF = page.locator("//input[@name='usernameRegisterPage']")
        this.emailTF = page.locator("//input[@name='emailRegisterPage']")
        this.passwordTF = page.locator("//input[@name='passwordRegisterPage']")
        this.confirmPassTF = page.locator("//input[@name='confirm_passwordRegisterPage']")
        this.firstNameTF = page.locator("//input[@name='first_nameRegisterPage']")
        this.lastNameTF = page.locator("//input[@name='last_nameRegisterPage']")
        this.phoneNumTF = page.locator("//input[@name='phone_numberRegisterPage']")
        this.countryDD = page.locator("//select[@name='countryListboxRegisterPage']")
        this.cityTF = page.locator("//input[@name='cityRegisterPage']")
        this.addressTF = page.locator("//input[@name='addressRegisterPage']")
        this.stateTF = page.locator("//input[@name='state_/_province_/_regionRegisterPage']")
        this.postalCodeTF = page.locator("//input[@name='postal_codeRegisterPage']")
        this.offersAndPromotionsCB = page.locator("//input[@name='allowOffersPromotion']")
        this.termsAndConditionsCB = page.locator("//input[@name='i_agree']")
        this.registerBtn = page.locator("#register_btn")
        
    }

    async createAccOperation(path, sheetName){
        let excel = new ExcelUtility()
        await this.userMenuLink.click()
        await this.createAccLink.click()
        
        let username = await excel.fetchingDataFromExcelFile(path, sheetName, 2, 2)
        await this.userNameTF.fill(username);

        let email = await excel.fetchingDataFromExcelFile(path, sheetName, 3, 2)
        await this.emailTF.fill(email);

        let password = await excel.fetchingDataFromExcelFile(path, sheetName, 4, 2)
        await this.passwordTF.fill(password);

        await this.confirmPassTF.fill(password);

        let firstname = await excel.fetchingDataFromExcelFile(path, sheetName, 5, 2)
        await this.firstNameTF.fill(firstname);

        let lastname = await excel.fetchingDataFromExcelFile(path, sheetName, 6, 2)
        await this.lastNameTF.fill(lastname);

        let phoneNum = await excel.fetchingDataFromExcelFile(path, sheetName, 7, 2)
        await this.phoneNumTF.fill(phoneNum);

        let country = await excel.fetchingDataFromExcelFile(path, sheetName, 8, 2)
        await this.countryDD.selectOption(country)

        let city = await excel.fetchingDataFromExcelFile(path, sheetName, 9, 2)
        await this.cityTF.fill(city);

        let address = await excel.fetchingDataFromExcelFile(path, sheetName, 10, 2)
        await this.addressTF.fill(address);

        let state = await excel.fetchingDataFromExcelFile(path, sheetName, 11, 2)
        await this.stateTF.fill(state);

        let postalcode = await excel.fetchingDataFromExcelFile(path, sheetName, 12, 2)
        await this.postalCodeTF.fill(postalcode);

        await this.offersAndPromotionsCB.uncheck();

        await this.termsAndConditionsCB.check()

        await this.registerBtn.click()

    }



}