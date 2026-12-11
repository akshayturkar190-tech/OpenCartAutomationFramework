import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {


    //1. private locators

    private readonly emailID: Locator;
    private readonly password: Locator;
    private readonly loginbutton: Locator;
    private readonly forgottonpass: Locator;
    private readonly loginerrormessage: Locator;
    //2.constructor of the page class: init the locators:
    constructor(page: Page) {
        super(page);
        this.emailID = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.password = page.getByLabel('Password');
        this.loginbutton = page.getByRole('button', { name: 'Login' });
        this.forgottonpass = page.getByRole('link', { name: 'Forgotten Password' }).first();
        this.loginerrormessage = this.page.locator('.alert.alert-danger.alert-dismissible')

    }
    //3.public page actions method/behaviour :encapsulation 

    async goToLoginPage(): Promise<void> {
        await this.page.goto('opencart/index.php?route=account/login');
    }



    async isForgottenpslinkexist(): Promise<boolean> {
        return await this.forgottonpass.isVisible();
    }

    async DoLogin(username: string, password: string): Promise<void> {
        console.log(`user cred: ${username}-${password}`);
        await this.emailID.fill(username);
        await this.password.fill(password);
        await this.loginbutton.click();
    }

    async IsInvalidLoginErrorDisplayed(): Promise<boolean> {
        return await this.loginerrormessage.isVisible();
    }

}


