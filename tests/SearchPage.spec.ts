
import { test, expect } from '../src/fixtures/pagefixtures';



test.beforeEach(async ({ loginPage }) => {

    await loginPage.goToLoginPage();
    await loginPage.DoLogin(process.env.USER_NAME!, process.env.PASS_WORD!);

});

test('verify search result count ', async({ homePage,  SearchResPage })=>
{
    await homePage.doSearch('macbook')
    let resultcount=await SearchResPage.getProductSearchResultCount();
console.log('search result count:', resultcount);
expect(resultcount).toBe(3);

})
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