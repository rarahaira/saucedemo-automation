import { test, expect } from "../pomFixtures";

test.describe("Login Test Scenarios", () => {

  test("standard_user: should redirect to /inventory.html", async ({ page, loginPage, testData }) => {
    await loginPage.loginAs(testData.USERS.standard_user.username, testData.USERS.standard_user.password);
    await expect(page).toHaveURL(testData.EXPECTED_URLS.inventory);
  });

  test("locked_out_user: should be blocked and show error message", async ({ page, loginPage, testData }) => {
    await loginPage.loginAs(testData.USERS.locked_out_user.username, testData.USERS.locked_out_user.password);
    await expect(page).not.toHaveURL(testData.EXPECTED_URLS.inventory);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(testData.ALREADYLOCKEDOUT_MESSAGES.locked_out);
  });

  test("problem_user: should redirect to /inventory.html", async ({ page, loginPage, testData }) => {
    await loginPage.loginAs(testData.USERS.problem_user.username, testData.USERS.problem_user.password);
    await expect(page).toHaveURL(testData.EXPECTED_URLS.inventory);
  });

  test("performance_glitch_user: should redirect to /inventory.html (slower)", async ({ page, loginPage, testData }) => {
    await loginPage.loginAs(testData.USERS.performance_glitch_user.username, testData.USERS.performance_glitch_user.password);
    await expect(page).toHaveURL(testData.EXPECTED_URLS.inventory, { timeout: 20_000 });
  });

  test("error_user: should redirect to /inventory.html", async ({ page, loginPage, testData }) => {
    await loginPage.loginAs(testData.USERS.error_user.username, testData.USERS.error_user.password);
    await expect(page).toHaveURL(testData.EXPECTED_URLS.inventory);
  });

  test("visual_user: should redirect to /inventory.html", async ({ page, loginPage, testData }) => {
    await loginPage.loginAs(testData.USERS.visual_user.username, testData.USERS.visual_user.password);
    await expect(page).toHaveURL(testData.EXPECTED_URLS.inventory);
  });

   test("incorrect_password: should be blocked and show error message", async ({ page, loginPage, testData }) => {
    await loginPage.loginAs(testData.USERS.incorrect_userpass.username, testData.USERS.incorrect_userpass.password);
    await expect(page).not.toHaveURL(testData.EXPECTED_URLS.inventory);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(testData.INCORRECTPASSWORD_MESSAGES.not_match);
  });


});
