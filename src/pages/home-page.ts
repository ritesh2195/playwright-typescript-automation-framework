import { Page } from "@playwright/test";
import { HeaderComponent } from "@pages/components/header-component";
import { BasePage } from "@pages/base-page";

export class HomePage extends BasePage {

    constructor(page:Page){

        super(page);
    }

    public get getHeaderComponent(){
        return new HeaderComponent(this.page)
    }
}