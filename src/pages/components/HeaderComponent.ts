import { Locator, Page } from "@playwright/test";
import { BasePage } from "../BasePage";

export class HeaderComponent {

    private readonly loginLink: Locator;
    private readonly logoutLink: Locator;
    private readonly loggedInUserEmail: Locator;
    private readonly registerLink: Locator;
    private readonly searchProductInput: Locator;
    private readonly shoppingCartLink: Locator;

    constructor(private readonly page: Page){
        this.loginLink = page.getByRole('link',{name:'Log in'});
        this.logoutLink = page.getByRole('link',{name:'Log out'});
        this.registerLink = page.getByRole('link', {name:'Register'});
        this.loggedInUserEmail = page.locator(".header-links a[href='/customer/info']");
        this.searchProductInput = page.locator('#small-searchterms');
        this.shoppingCartLink = page.locator("//div[@class='header-links']//a[@class='ico-cart']")
    }

    /**
     * Click on the Log in link
     */
    public async clickLoginLink(){
        await this.loginLink.click();
    }

    /**
     * Click on the Log out link
     */
    public async clickLogOutLink(){
        await this.logoutLink.click();
    }

    /**
     * Click on the Register link
     */
    public async clickRegisterLink(){
        await this.registerLink.click();
    }

    /**
     * Verify logout link is visible
     * @returns True if logout link is visible otherwise false
     */
    public async isAtLogoutLinkVisible(): Promise<boolean>{
        return await this.logoutLink.isVisible()
    }

    /**
     * Retrieve email id of logged in user
     * @returns Email id of logged in user
     */
    public async getLoggedInUserEmail(): Promise<string>{
        return await this.loggedInUserEmail.textContent() ?? '';
    }

    /**
     * Navigate to account page by clicking logged in user email link
     */
    public async navigateToAccountPage(): Promise<void>{
        await this.loggedInUserEmail.click();
    }

    /**
     * Searching product by entering product and press enter button
     * @param product - name of product to search
     */
    public async searchProduct(product: string){
        await this.searchProductInput.fill(product);
        await this.page.keyboard.press('Enter')
    }

    /**
     * Click on shopping cart link
     */
    public async clickShoppingCartLink(){
        await this.shoppingCartLink.click();
    }
}