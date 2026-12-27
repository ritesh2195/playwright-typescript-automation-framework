import { Locator, Page } from "@playwright/test";
import { BasePage } from "@pages/BasePage";
import { CustomerInfoComponent } from "@pages/components/CustomerInfoComponent";

export class AccountPage extends BasePage{
    
    private readonly customerInfoLink: Locator;
    private readonly orderLink: Locator;
    private readonly adressesLink: Locator;

    constructor(page:Page){
        super(page);
        this.customerInfoLink = page.getByRole('link',{name:'Customer Info'});
        this.orderLink = page.getByRole('link',{name:'Order'});
        this.adressesLink = page.getByRole('link',{name:'Addresses'});
    }

    /**
     * Return CustomerInfoSection class object
     * @returns object of CustomerInfoSection class 
     */
    public get getCustomerInfoSection() {
        return new CustomerInfoComponent(this.page);;
    }

    /**
     * Click on Addresses link in left menu navigation
     */
    public async clickAddressesLink(): Promise<void> {
        await this.adressesLink.click();
    }

    /**
     * Click on Order link in left menu navigation
     */
    public async clickOrderLink(): Promise<void>{
        await this.orderLink.click();
    }
}