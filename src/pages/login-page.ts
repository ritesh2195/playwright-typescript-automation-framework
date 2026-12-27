import { Locator, Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";
export class LoginPage extends BasePage{
    private readonly emailInput:Locator;
    private readonly passwordInput:Locator;
    private readonly loginButton:Locator;

    constructor(page:Page){
        super(page);
        this.emailInput = page.getByLabel("Email");
        this.passwordInput = page.getByLabel("Password");
        this.loginButton = page.getByRole('button', { name: 'Log in' });
    }

    /**
     * 
     * @param email - a valid email address of the user
     * @param password - valid password of the user
     * @returns A promise that resolves when the user logged in the application
     */
    public async doLogin(email: string, password: string){
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}