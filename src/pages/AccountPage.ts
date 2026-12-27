import { Locator, Page } from "@playwright/test";
import { BasePage } from "@pages/BasePage";
import { CustomerInfoComponent } from "@pages/components/CustomerInfoComponent";
import { AddressComponent } from "@pages/components/AccountPageComponent/AddressesComponent";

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
    public get getCustomerInfoComponent() {
        return new CustomerInfoComponent(this.page);;
    }

    /**
     * Return Addresses component class object
     * @returns object of AddressesComponent class 
     */
    public get getAddressesComponent(){
        return new AddressComponent(this.page);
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