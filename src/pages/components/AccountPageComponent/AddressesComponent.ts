import { Locator, Page } from "@playwright/test";
import { BasePage } from "@src/pages/BasePage";

export class AddressComponent{

    private readonly addNewButton:Locator;
    private readonly firstNameInput:Locator;
    private readonly lastNameInput:Locator;
    private readonly emailInput:Locator;
    private readonly companyInput:Locator;
    private readonly countryDropdown:Locator;
    private readonly stateDropdown:Locator;
    private readonly cityInput:Locator;
    private readonly address1Input:Locator;
    private readonly address2Input:Locator;
    private readonly zipCodeInput:Locator;
    private readonly phoneNumberInput:Locator;
    private readonly faxNumberInput:Locator;
    private readonly saveButton:Locator;
    
    constructor(private readonly page:Page){
        this.addNewButton = page.getByRole('button',{name:'Add new'});
        this.firstNameInput = page.getByLabel('First name:');
        this.lastNameInput = page.getByLabel('Last name:');
        this.emailInput = page.getByLabel('Email:');
        this.companyInput = page.getByLabel('Company:');
        this.countryDropdown = page.getByLabel('Country:');
        this.stateDropdown = page.getByLabel('State / province:');
        this.cityInput = page.getByLabel('City:');
        this.address1Input = page.getByLabel('Address 1:');
        this.address2Input = page.getByLabel('Address 2:');
        this.zipCodeInput = page.getByLabel('Zip / postal code:');
        this.phoneNumberInput = page.getByLabel('Phone number:');
        this.faxNumberInput = page.getByLabel('Fax number:');
        this.saveButton = page.getByRole('button',{name:'Save'});
    }
}