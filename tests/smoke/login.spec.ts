import {test, expect} from "../../src/fixtures/base-fixture";
import {env} from '../../src/config/env'

test.describe("Login Test", ()=>{

    test("Verify login test", async function({homePage, loginPage}){

        await homePage.launchUrl();

        await homePage.getHeaderComponent.clickLoginLink();

        await loginPage.doLogin(env.testUserEmail, env.testUserPassword);

        expect(await homePage.getHeaderComponent.isAtLogoutLinkVisible()).toBeTruthy()

        expect(await homePage.getHeaderComponent.getLoggedInUserEmail()).toEqual(env.testUserEmail);
    })
})