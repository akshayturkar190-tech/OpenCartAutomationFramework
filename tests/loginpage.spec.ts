
import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import {HomePage}  from '../src/pages/HomePage';
 import {meta , log} from 'reporting-labs';


let loginPage: LoginPage;
let homePage:HomePage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    homePage =new HomePage(page);
})
test('login page title test', async () => {
    meta({priority:'P2', severity:'critical', owner:'Akshay S Turkar', story:'US08', epic:'Ep09',feature:'page title',issue:'bugs212'})

    let pageTitle = await loginPage.getLoginPageTitle();

    console.log('Login page title:', pageTitle);
        await log('login page title', pageTitle);

    expect(pageTitle).toBe('Account Login');
});

test('forget pw link exist test', async () => {
    meta({priority:'P0', severity:'blocker', owner:'naman shende', story:'US089', epic:'Ep78',feature:'forgot link exit test',issue:'bugs212'})

    expect(await loginPage.isForgottenpslinkexist()).toBeTruthy();
});

test('user is able to login ', async () => {
    meta({priority:'P4', severity:'minor', owner:'kundan bagchi', story:'US11', epic:'Ep12',feature:'login check ',issue:'bugs123'})

    await loginPage.DoLogin('testakky123@gmail.com', 'test123')
    expect.soft(await homePage.isLogOutLinkExist()).toBeTruthy();
    expect.soft(await homePage.getHomePageTitle()).toBe('My Account')
});