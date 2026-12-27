import { Page } from "@playwright/test";
import { HeaderComponent } from "@pages/components/HeaderComponent";
import { BasePage } from "@pages/BasePage";

export class HomePage extends BasePage {

    constructor(page:Page){

        super(page);
    }

    public get getHeaderComponent(){
        return new HeaderComponent(this.page)
    }
}