import { test, expect } from "@playwright/test";

test.describe("Continue on Failure Suite-edited", () => {
  test.describe.configure({ mode: "serial" });
  let sharedPage;

  test.beforeAll(async ({ browser }) => {
    // Create the page once. It lives as long as this describe block.
    sharedPage = await browser.newPage();
  });

  test("Step 1: Navigate", async () => {
    await sharedPage.goto("https://playwright.dev");
    // If this fails (e.g. timeout), Step 2 will STILL run.
    //await expect(sharedPage).toHaveTitle(/Wrong Title/);
    console.log("Executed Step 1");
  });

  test("Step 2: Click Link", async () => {
    // This test will attempt to run even if Step 1 failed.
    // await expect(sharedPage.getByRole("link", { name: "Get started" })).toBeVisible;
    // await expect(      sharedPage.getByRole("heading", { name: "Installation" }),    ).toBeVisible();
    const getStartedLink = sharedPage.getByRole("link", {
      name: "Get started",
    });
    const isVisible = await getStartedLink.isVisible();
    if (isVisible) {
      console.log("Get Started link is visible");
    } else {
      console.log("Get Started link is not visible");
    }
    console.log("Executed step 2");
  });

  test.afterAll(async () => {
    await sharedPage.close();
    console.log("Executed afterAll");
  });
});
