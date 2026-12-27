import { expect } from "@playwright/test";
import {test as setup} from "../src/fixtures/base-fixture";
import {env} from "../src/config/env";
import path from "path";

setup("Verify login test", async function({homePage, loginPage, page}){

        await homePage.launchUrl();

        await homePage.getHeaderComponent.clickLoginLink();

        await loginPage.doLogin(env.testUserEmail, env.testUserPassword);

        expect(await homePage.getHeaderComponent.isLogoutLinkVisible()).toBeTruthy()

        expect(await homePage.getHeaderComponent.getLoggedInUserEmail()).toEqual(env.testUserEmail);

        await page.context().storageState({path: path.resolve(process.cwd(), "auth/user.json")})
})