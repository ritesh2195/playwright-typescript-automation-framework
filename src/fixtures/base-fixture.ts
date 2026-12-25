import {test as baseTest, expect} from '@playwright/test'
import { BasePage } from '../pages/BasePage'
import {HomePage} from "../pages/HomePage"
import { LoginPage } from '../pages/LoginPage';
import { Header } from '../pages/components/Header';
import { RegisterPage } from '../pages/RegisterPage';
import { AccountPage } from '../pages/AccountPage';
import { ProductListPage } from '../pages/ProductListPage';
import { ShoppingCartPage } from '../pages/ShoppingCartPage';


export const test = baseTest.extend<{
    basePage: BasePage,
    homePage: HomePage,
    loginPage: LoginPage,
    header: Header,
    registerPage:RegisterPage,
    accountPage: AccountPage,
    productListPage: ProductListPage,
    shoppingCartPage: ShoppingCartPage
}>({
    basePage: async ({page}, use)=>{
        await use(new BasePage(page));
    },
    homePage: async ({page}, use) =>{
        await use(new HomePage(page));
    },
    loginPage: async({page}, use) =>{
        await use(new LoginPage(page));
    },
    header: async({page}, use)=>{
        await use(new Header(page));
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