import { test } from "@playwright/test";
import { WebTablesPage } from "../pages/WebTablePage.js";
import { readDataFromCSV } from "../common/Utils.js";

const testData = readDataFromCSV("testcase/data/WebTable_TC1_6.csv");
test.describe("Web Tables Test", () => {
  for (const data of testData) {
    test(`Search user by ${data.SearchBy}`, async ({ page }) => {
      const webTablesPage = new WebTablesPage(page);

      await page.goto("/webtables");
      const keyword = data.Keyword ?? "";

      await webTablesPage.search(keyword);

      await webTablesPage.verifySearchResult(data.SearchBy ?? "", keyword);
    });
  }
});