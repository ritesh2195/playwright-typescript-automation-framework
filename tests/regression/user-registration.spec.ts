import { test, expect } from "../../src/fixtures/base-fixture";
import { createUserRegistrationData } from "../test-data/register-user.data"

test.describe("User registration test", () => {
  test("User registration with user details", async function ({
    homePage,
    loginPage,
    registerPage,
    accountPage,
  }) {
    const userDetails = createUserRegistrationData();

    await homePage.launchUrl();
    await homePage.getHeaderComponent.clickRegisterLink();
    await registerPage.registerNewUser(userDetails);
    expect(await homePage.getHeaderComponent.isAtLogoutLinkVisible()).toBeTruthy();
    expect(await homePage.getHeaderComponent.getLoggedInUserEmail()).toEqual(userDetails.email);
    await homePage.getHeaderComponent.navigateToAccountPage();
    const savedUserDetails = await (await accountPage.getCustomerInfoSection).getSavedUserDetails();
    expect(savedUserDetails).toMatchObject({
      email: userDetails.email,
      firstName: userDetails.firstName,
      lastName: userDetails.lastName,
      gender: userDetails.gender,
    });
    await homePage.getHeaderComponent.clickLogOutLink();
    await homePage.getHeaderComponent.clickLoginLink();
    await loginPage.doLogin(userDetails.email, userDetails.password);
    await homePage.getHeaderComponent.isAtLogoutLinkVisible();
  });
});
