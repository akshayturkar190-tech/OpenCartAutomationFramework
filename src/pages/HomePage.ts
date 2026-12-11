
import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage"


export class HomePage extends BasePage {

    //private locators
    private readonly logOutLink: Locator;
    private readonly headers: Locator;
    private readonly searchBox: Locator;
    private readonly searchIcon: Locator;
    //private readonly homePttitle:Locator;
    //CONSTRUCTOR OF THE CLASS  .initializing the locator

    constructor(page: Page) {
        super(page);
        this.logOutLink = page.getByRole('link', { name: 'logout' });
        this.headers = page.getByRole('heading', { level: 2 });
        this.searchBox = page.getByRole('textbox', { name: 'Search' });
        this.searchIcon = page.locator('#search button');
    }

    async getHomePageTitle(): Promise<string> {
        return await this.page.title();
    }

    async isLogOutLinkExist(): Promise<boolean> {
        return await this.logOutLink.isVisible();
    }

    async getHomePageHeaders(): Promise<string[]> {
        return await this.headers.allInnerTexts();

    }
    async doSearch(searchKey: string) {
        console.log('search key', searchKey);
        this.searchBox.fill(searchKey);

    }












}