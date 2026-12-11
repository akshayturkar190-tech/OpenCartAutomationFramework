
import { test, expect } from '../src/fixtures/pagefixtures';
import { BasePage } from '../src/pages/BasePage';
import { LoginPage } from '../src/pages/LoginPage';
import {meta ,log} from 'reporting-labs';

test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();

});

test('Testing the login page title test with fix', async ({ loginPage }) => {
meta({priority:'P2' , severity:'major' , owner:'AKshayT' , story:'US02', epic:'ep321', feature:'54', issue:'bug21'});

    let pageTitle = await loginPage.getPageTitle();
    console.log('Login page title:', pageTitle);
    log('login page title',pageTitle);
    expect(pageTitle).toBe('Account Login');
});

test('forget pw link exist test', async ({ loginPage }) => {
meta({priority:'P3' , severity:'minor' , owner:'sangita' , story:'US12', epic:'ep31', feature:'4', issue:'bug221'});

    expect(await loginPage.isForgottenpslinkexist()).toBeTruthy();
});

test('user is now able to login ', async ({ loginPage, homePage }) => {
meta({priority:'P4' , severity:'critical' , owner:'ramesh' , story:'US022', epic:'ep98', feature:'87', issue:'bug43'});

    await loginPage.DoLogin(process.env.USER_NAME!, process.env.PASS_WORD!);
    expect.soft(await homePage.isLogOutLinkExist()).toBeTruthy();
    expect.soft(await homePage.getHomePageTitle()).toBe('My Account')
});

//common features test

test('App logo exists on the login page', async ({ basePage }) => {
    expect(await basePage.islogoVisible()).toBeTruthy();
});
test('search box  exists on the login page', async ({ basePage }) => {
    expect(await basePage.isSearchBoxVisible()).toBeTruthy();
});
test('cart button  exists on the login page', async ({ basePage }) => {
    expect(await basePage.isCartButtonVisible()).toBeTruthy();
});
test('count of the footer links on the login page', async ({ basePage }) => {
    expect(await basePage.getPageFooterCount()).toBe(16);
});
