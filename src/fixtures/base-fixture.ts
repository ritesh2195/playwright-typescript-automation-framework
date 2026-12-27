import {test as baseTest, expect} from '@playwright/test'
import {HomePage} from "@pages/home-page"
import { LoginPage } from '@pages/login-page';
import { RegisterPage } from '@pages/register-page';
import { AccountPage } from '@pages/account-page';
import { ProductListPage } from '@pages/product-list-page';
import { ShoppingCartPage } from '@pages/shopping-cart-page';

type Pages = {
    homePage: HomePage;
    loginPage: LoginPage;
    registerPage: RegisterPage;
    accountPage: AccountPage;
    productListPage: ProductListPage;
    shoppingCartPage: ShoppingCartPage;
};

export const test = baseTest.extend<Pages>({
    homePage: async ({page}, use) =>{
        await use(new HomePage(page));
    },
    loginPage: async({page}, use) =>{
        await use(new LoginPage(page));
    },
    registerPage: async({page}, use)=>{
        await use(new RegisterPage(page));
    },
    accountPage: async({page}, use)=>{
        await use(new AccountPage(page));
    },
    productListPage: async({page}, use)=>{
        await use(new ProductListPage(page));
    },
    shoppingCartPage: async({page}, use)=>{
        use(new ShoppingCartPage(page));
    }
});

export {expect}