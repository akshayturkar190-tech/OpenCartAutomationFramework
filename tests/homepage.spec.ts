import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { HomePage } from '../src/pages/HomePage';
import { TIMEOUT } from 'dns';
import * as allure from "allure-js-commons";



let loginPage: LoginPage;
let homePage: HomePage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    await loginPage.DoLogin('testakky123@gmail.com', 'test123');
    homePage = new HomePage(page);
});

test('hompe page title test', async () => {
    let pageTitle = await homePage.getHomePageTitle();
    console.log('Home page title:', pageTitle);
    expect(pageTitle).toBe('My Account');

})

test.skip('log out link exist test ', async () => {

    expect(await homePage.isLogOutLinkExist()).toBeTruthy();
});

test('home page headers exist test', async () => {
    await allure.suite("Login Tests");
    await allure.severity("critical");
    await allure.feature("Authentication");
    await allure.story("Valid Login");
    await allure.description("Verify user can login with valid credentials");
    
    let allHeaders = await homePage.getHomePageHeaders();
    console.log('home page headers:', allHeaders);


    allure.step('verification of headers with steps', async () => {
        expect.soft(allHeaders).toHaveLength(4);

    });
    allure.step('verification of headers with steps', async () => {

        expect.soft(allHeaders).toEqual([
            'My Account',
            'My Orders',
            'My Affiliate Account',
            'Newsletter'
        ]);
    });
});
