import {test as baseTest, expect} from '@playwright/test'
import {HomePage} from "../pages/HomePage"
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { AccountPage } from '../pages/AccountPage';
import { ProductListPage } from '../pages/ProductListPage';
import { ShoppingCartPage } from '../pages/ShoppingCartPage';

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