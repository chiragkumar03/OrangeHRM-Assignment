import { test, expect, chromium } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import loginData from '../test-data/loginData.json';
import { logInfo, logError, logStep } from '../CommonUtils/Logs';
import { randomText } from '../CommonUtils/randomData';

let page;
let loginPage;

test.describe('OrangeHRM UI Tests', () => {

    test.beforeAll(async () => {

        logInfo("Launching Browser");
        const browser = await chromium.launch();
        const context = await browser.newContext();
        page = await context.newPage();
        loginPage = new LoginPage(page);
        logInfo("Opening OrangeHRM Login Page");
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    });

    test('Test Case 1: Invalid Login Test', async () => {

        try {

            logInfo("Starting Invalid Login Test");
            logStep("Navigating to Login Page");
            await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
            logStep("Entering Invalid Credentials");
            await page.waitForTimeout(3000);
            await loginPage.login(
                loginData.invalidUser.username,
                loginData.invalidUser.password
            );
            logStep("Validating Error Message");
            await expect(page.locator('.oxd-alert-content.oxd-alert-content--error'))
                .toContainText('Invalid credentials');
            logInfo("Invalid Login Error Message Validated Successfully");

        } catch (error) {
            logError("Invalid Login Test Failed");
            logError(error);
            throw error;
        }

    });

    test('Test Case 2: Valid Login Test', async () => {

        try {

            logInfo("Starting Valid Login Test");
            logStep("Entering Valid Credentials");
            await page.waitForTimeout(3000);
            await loginPage.login(
                loginData.validUser.username,
                loginData.validUser.password
            );
            logStep("Waiting for Dashboard Page");
            await page.waitForURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
            logStep("Validating Dashboard URL");
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
            logInfo("Valid Login Successful");

        } catch (error) {

            logError("Valid Login Test Failed");
            logError(error);
            throw error;
        }

    });

    test('Test Case 3: Add Employee in PIM', async () => {

        try {

            logInfo("Starting Add Employee");
            logStep("Clicking on PIM Menu");
            await loginPage.ClickOnPIM();
            logStep("Clicking on Add Employee");
            await loginPage.ClickOnAddEmployee();
            logStep("Validating Add Employee Page");
            await expect(page.locator("//h6[normalize-space()='Add Employee']"))
                .toHaveText("Add Employee");
            logInfo("Add Employee Page Opened Successfully");

        } catch (error) {

            logError("Add Employee Test Failed");
            logError(error);
            throw error;
        }

    });

    test('Test Case 4: Add Employee Data in PIM', async () => {

        try {

            logInfo("Starting Add Employee Data Validation");
            logStep("Getting Employee Full Name Label Text");
            const employeeText = await loginPage.getEmployeeFullNameText();
            logStep("Validating Employee Full Name Label");
            expect(employeeText.trim()).toBe("Employee Full Name");
            logStep("Getting Employee ID Label Text");
            const employeeId = await loginPage.getEmployeeId();
            logStep("Validating Employee ID Label");
            expect(employeeId.trim()).toBe("Employee Id");
            logInfo("Employee Data Fields Validated Successfully");
            await page.waitForTimeout(3000);
            const firstName = randomText();
            const middleName = randomText();
            const lastName = randomText();
            logInfo(`Generated First Name: ${firstName}`);
            logInfo(`Generated Last Name: ${lastName}`);
            await loginPage.addEmployeeData(firstName, middleName, lastName);
            logStep("Clicking Save Button");
            await loginPage.ClickOnSavebtn();
            const ToastSuccessfullMsg = await loginPage.getToastMsgText();
            expect(ToastSuccessfullMsg.trim()).toBe("Successfully Saved");
            await page.waitForTimeout(8000);
            await loginPage.ClickOnEmployeeList();
            await loginPage.HintsEmployeeData(firstName);
            logInfo("HintsData filled successfully with first name");
            await loginPage.ClickOnSearchbtn();
            await page.waitForTimeout(5000);

        } catch (error) {

            logError("Add Employee Data Test Failed");
            logError(error);
            throw error;
        }

    });

    test('Test Case 5: Edit Employee Data in PIM', async () => {

        try {
            await page.waitForTimeout(3000);
            await loginPage.ClickOnEditIcon();
            await page.waitForTimeout(3000);
            const firstName = randomText();
            const middleName = randomText();
            const lastName = randomText();
            logInfo(`Generated First Name: ${firstName}`);
            logInfo(`Generated Last Name: ${lastName}`);
            await loginPage.addEmployeeData(firstName, middleName, lastName);
            await loginPage.ClickOnSavebtnEdit();
            const ToastUpdatedMsg = await loginPage.getToastUpdatedMsg();
            expect(ToastUpdatedMsg.trim()).toBe("Successfully Updated");
            await page.waitForTimeout(3000);
            await loginPage.ClickOnEmployeeList();
            await loginPage.HintsEmployeeData(firstName);
            logInfo("HintsData filled successfully with first name");
            await loginPage.ClickOnSearchbtn();
            await page.waitForTimeout(4000);

        } catch (error) {

            logError("Edit Employee Data Test Failed");
            logError(error);
            throw error;
        }

    });

    test('Test Case 6: Delete Employee Data in PIM', async () => {

        try {

            logInfo("Starting Delete Employee Data Test");
            await page.waitForTimeout(3000);
            logStep("Deleting Employee Data");
            await loginPage.DeleteEmployeeData();
            logStep("Validating Delete Cancel Button Text");
            const validateDeleteCancel = await loginPage.getDeleteCancelText();
            expect(validateDeleteCancel.trim()).toBe("No, Cancel");
            logStep("Validating Delete Yes Button Text");
            const validateDeleteYesText = await loginPage.getDeleteYesbtnText();
            expect(validateDeleteYesText.trim()).toBe("Yes, Delete");
            logStep("Clicking Delete Button");
            await loginPage.ClickOnDeletebtn();
            logStep("Validating Delete Toast Message");
            const validateDeleteToastMsg = await loginPage.getDeleteToastMsg();
            expect(validateDeleteToastMsg.trim()).toBe("Successfully Deleted");
            logInfo("Employee Data Deleted Successfully");

        } catch (error) {

            logError("Delete Employee Data Test Failed");
            logError(error);
            throw error;
        }

    });

});