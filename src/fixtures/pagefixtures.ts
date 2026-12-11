
import { test as baseTest } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import {SearchResultPage} from '../pages/SearchResultPage';

type pageFixtures = {

    basePage: BasePage;
    loginPage: LoginPage;
    homePage: HomePage;
    SearchResPage:SearchResultPage;

};

//extend the playwright test:using baseTest:extend inheritence

export let test = baseTest.extend<pageFixtures>({

    basePage: async ({ page }, use) => {
        let basePage = new BasePage(page);
        await use(basePage);
    },

    loginPage: async ({ page }, use) => {
        let loginPage = new LoginPage(page);
        await use(loginPage);
    },

    homePage: async ({ page }, use) => {
        let homePage = new HomePage(page)
        await use(homePage);
    },

    SearchResPage: async ({ page }, use) => {
        let SearchResultsPage = new SearchResultPage(page)
        await use(SearchResultsPage);
    },


});

export { expect } from '@playwright/test';