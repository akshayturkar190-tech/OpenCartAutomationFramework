import { test, expect } from '../src/fixtures/pagefixtures';
import{meta , log} from 'reporting-labs';


test.beforeEach(async ({ loginPage }) => {

    await loginPage.goToLoginPage();
    await loginPage.DoLogin('testakky123@gmail.com', 'test123');

});

test('hompe page title test', async ({ homePage }) => {
    meta({priority:'P0' , severity:'blocker' , owner:'AKshayTs' , story:'US0022', epic:'ep321', feature:'54', issue:'bug21'});
    
    let pageTitle = await homePage.getHomePageTitle();
    console.log('Home page title:', pageTitle);
    expect(pageTitle).toBe('My Account');

})

test('log out link exist test ', async ({ homePage }) => {

    expect(await homePage.isLogOutLinkExist()).toBeTruthy();
});

test('home page headers exist test', async ({ homePage }) => {
    let allHeaders = await homePage.getHomePageHeaders();
    console.log('home page headers:', allHeaders);
    expect.soft(allHeaders).toHaveLength(4);
    expect.soft(allHeaders).toEqual([
        'My Account',
        'My Orders',
        'My Affiliate Account',
        'Newsletter'
    ])
});

//common feature  test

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
