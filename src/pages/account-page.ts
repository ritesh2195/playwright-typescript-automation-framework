import { Locator, Page } from "@playwright/test";
import { BasePage } from "@pages/base-page";
import { CustomerInfoComponent } from "@pages/components/address-component/customer-info-component";
import { AddressesComponent } from "@pages/components/address-component/addresses-component";

export class AccountPage extends BasePage{
    
    private readonly customerInfoLink: Locator;
    private readonly orderLink: Locator;
    private readonly addressesLink: Locator;

    constructor(page:Page){
        super(page);
        this.customerInfoLink = page.getByRole('link',{name:'Customer Info'});
        this.orderLink = page.getByRole('link',{name:'Order'});
        this.addressesLink = page.getByRole('link',{name:'Addresses'});
    }

    /**
     * Return CustomerInfoSection class object
     * @returns object of CustomerInfoSection class 
     */
    public get customerInfoComponent() {
        return new CustomerInfoComponent(this.page);
    }

    /**
     * Return Addresses component class object
     * @returns object of AddressesComponent class 
     */
    public get addressesComponent(){
        return new AddressesComponent(this.page);
    }

    /**
     * Click on Addresses link in left menu navigation
     */
    public async clickAddressesLink(): Promise<void> {
        await this.addressesLink.click();
    }

    /**
     * Click on Order link in left menu navigation
     */
    public async clickOrderLink(): Promise<void>{
        await this.orderLink.click();
    }
}