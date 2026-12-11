import { Page, Locator } from "@playwright/test";

export class BasePage {

  protected readonly page: Page

  //common locators across all pages

  protected readonly logo: Locator;
  protected readonly SearchBox: Locator;
  protected readonly SearchIcon: Locator;
  protected readonly footerlinks: Locator;
  protected readonly currency: Locator;
  protected readonly cartButton: Locator;


  constructor(page: Page) {
    this.page = page;
    this.logo = page.getByRole('img', { name: 'naveenopencart' });
    this.SearchBox = page.getByRole('textbox', { name: 'Search' });
    this.SearchIcon = page.locator('div#search button');
    this.footerlinks = page.locator('footer a')
    this.currency = page.getByRole('button', { name: '$ Currency  ' })
    this.cartButton = page.locator('div#cart button');

  }

  async islogoVisible(): Promise<boolean> {
    return await this.logo.isVisible();
  }
  async isSearchBoxVisible(): Promise<boolean> {
    return await this.SearchBox.isVisible();
  }
  async isSearchIconVisible(): Promise<boolean> {
    return await this.SearchIcon.isVisible();
  }
  async getPageFooterCount(): Promise<number> {
    return this.footerlinks.count();
  }
  async isCartButtonVisible(): Promise<boolean> {
    return await this.cartButton.isVisible();
  }
  async isCurrencyVisible() {
    return await this.currency.isVisible();
  }

  //page level generic methods

  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  getPageCurrentTitle(): string {
    return this.page.url();
  }

  async waitForpageLoad() {
    this.page.waitForLoadState('load');
  }

  async screenshot(name: string) {
    return await this.page.screenshot({
      fullPage: true,
      path: `reports/screenshot/${name}.png`
    })

  }

}