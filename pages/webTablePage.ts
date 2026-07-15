import { expect, type Locator, type Page } from "@playwright/test";

export class WebTablesPage {
  readonly page: Page;
  readonly txtSearch: Locator;
  searchResultXpath: string = "xpath=//tbody/tr/td[@param]";

  constructor(page: Page) {
    this.page = page;
    this.txtSearch = page.locator("#searchBox");
  }

  async search(keyword: string) {
    await this.txtSearch.fill(keyword);
    await this.txtSearch.press("Enter");
  }

  async verifySearchResult(keyword: string, searchBy: string) {
    switch (searchBy) {
      case "FirstName":
        await this.getSearchResult(1, keyword);
        break;
      case "LastName":
        await this.getSearchResult(2, keyword);
        break;
      case "Age":
        await this.getSearchResult(3, keyword);
        break;
      case "Email":
        await this.getSearchResult(4, keyword);
        break;
      case "Salary":
        await this.getSearchResult(5, keyword);
        break;
      case "Department":
        await this.getSearchResult(6, keyword);
        break;
    }
  }
  async getSearchResult(columnIndex: number, keyword: string) {
    const searchResultLocator = this.searchResultXpath.replace(
      "@param",
      columnIndex.toString(),
    );
    const text = await this.page.locator(searchResultLocator).textContent();
    expect(text).toContain(keyword);
  }
}