import { test, expect } from "../../src/fixtures/base-fixture";
import {env} from '../../src/config/env'

test.describe("search product test", ()=>{
    test("valid search product", async function({
        homePage,  
        loginPage,
        productListPage,
        shoppingCartPage
    }){
        await homePage.launchUrl();
        await homePage.getHeaderComponent.searchProduct('laptop');
        const { title, price } = await productListPage.addProductToCart();
        await homePage.getHeaderComponent.clickShoppingCartLink();
        const cartPrice = Number(await shoppingCartPage.getProductTotalPrice());
        expect(price).toEqual(cartPrice)
        await shoppingCartPage.checkTermOfService();
        await shoppingCartPage.clickCheckoutButton();
        await loginPage.doLogin(env.testUserEmail, env.testUserPassword);
    })
})