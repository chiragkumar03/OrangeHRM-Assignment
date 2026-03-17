//Page Class Contains All Xpath and Locators
export class LoginPage {

    constructor(page) {

        this.page = page;
        this.usernameInput = page.locator("//input[@placeholder='Username']");
        this.passwordInput = page.locator("//input[@placeholder='Password']");
        this.loginButton = page.locator("//button[normalize-space()='Login']");
        this.PIMBtn = page.locator("//span[normalize-space()='PIM']");
        this.AddEmployee = page.locator("//a[normalize-space()='Add Employee']");
        this.EmployeeFullName = page.locator("//label[normalize-space()='Employee Full Name']");
        this.EmployeeID = page.locator("//label[normalize-space()='Employee Id']");
        this.FirstName = page.locator("//input[@placeholder='First Name']");
        this.MiddleName = page.locator("//input[@placeholder='Middle Name']");
        this.LastName = page.locator("//input[@placeholder='Last Name']");
        this.Savebtn = page.locator("//button[normalize-space()='Save']");
        this.ToastMsg = page.locator("//p[text()='Successfully Saved']");
        this.EmployeeList = page.locator("//a[normalize-space()='Employee List']");
        this.HintsData = page.locator("(//input[@placeholder='Type for hints...'])[1]");
        this.Searchbtn = page.locator("//button[normalize-space()='Search']");
        this.EditIcon = page.locator("//div[@class='orangehrm-container']//button[1]");
        this.SavebtnEdit = page.locator("(//button[@type='submit'][normalize-space()='Save'])[1]");
        this.ToastUpdatedMsg = page.locator("//p[text()='Successfully Updated']");
        this.DeleteEmployee = page.locator("//div[@class='orangehrm-paper-container']//button[2]").first();
        this.DeleteCancelbtn = page.locator("//button[normalize-space()='No, Cancel']");
        this.DeleteYesbtn = page.locator("//button[normalize-space()='Yes, Delete']");
        this.ToastDeleteMsg = page.locator("//p[text()='Successfully Deleted']");
    }

    async login(username, password) {
        await this.usernameInput.waitFor({ state: 'visible' });
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
    async ClickOnPIM() {
        await this.PIMBtn.click();
    }
    async ClickOnAddEmployee() {
        await this.AddEmployee.click();
    }
    async getEmployeeFullNameText() {
        await this.EmployeeFullName.waitFor({ state: 'visible' });
        return await this.EmployeeFullName.textContent();
    }
    async getEmployeeId() {
        return await this.EmployeeID.textContent();
    }
    async addEmployeeData(FirstName, MiddleName, LastName) {
        await this.FirstName.fill(FirstName);
        await this.MiddleName.fill(MiddleName);
        await this.LastName.fill(LastName);
    }
    async ClickOnSavebtn() {
        await this.Savebtn.click();
    }
    async getToastMsgText(){
        return await this.ToastMsg.textContent();
    }
    async ClickOnEmployeeList() {
        await this.EmployeeList.click();
    }
    async HintsEmployeeData(firstName) {
        await this.HintsData.waitFor({ state: 'visible' });
        await this.HintsData.fill(firstName);
    }
    async ClickOnSearchbtn(){
        await this.Searchbtn.click();
    }
    async ClickOnEditIcon(){
        await this.EditIcon.click();
    }
    async ClickOnSavebtnEdit(){
        await this.SavebtnEdit.click();
    }
    async getToastUpdatedMsg(){
        return await this.ToastUpdatedMsg.textContent();
    }
    async DeleteEmployeeData(){
        await this.DeleteEmployee.click();
    }
    async getDeleteCancelText(){
        return await this.DeleteCancelbtn.textContent();
    }
    async getDeleteYesbtnText(){
        return await this.DeleteYesbtn.textContent();
    }
    async ClickOnDeletebtn(){
        await this.DeleteYesbtn.click();
    }
    async getDeleteToastMsg(){
        return await this.ToastDeleteMsg.textContent();
    }
}