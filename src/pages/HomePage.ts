import { Page } from "@playwright/test";
import { HeaderComponent } from "./components/HeaderComponent";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {

    constructor(page:Page){

        super(page);
    }

    public get getHeaderComponent(){
        return new HeaderComponent(this.page)
    }
}