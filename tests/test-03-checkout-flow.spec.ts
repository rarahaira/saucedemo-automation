import { test, expect } from "../pomFixtures";

test.describe("Checkout Flow", () => {
  test("standard_user should complete checkout successfully", async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    testData,
  }) => {
    let selectedProduct: string;
    const firstName = testData.randomString(6);
    const lastName = testData.randomString(6);
    const postalCode = testData.randomPostalCode(5);

    await test.step("Login as standard_user", async () => {
      await loginPage.loginAs(testData.USERS.standard_user.username, testData.USERS.standard_user.password);
      await expect(page).toHaveURL(testData.EXPECTED_URLS.inventory);
    });

    await test.step("Add one product to cart", async () => {
      selectedProduct = await inventoryPage.getFirstProductName();
      await inventoryPage.addProductToCart(selectedProduct);
      expect(await inventoryPage.getCartBadgeCount()).toBe("1");
    });

    await test.step("Navigate to Cart page", async () => {
      await inventoryPage.navigateToCart();
      await expect(page).toHaveURL(testData.EXPECTED_URLS.cart);
    });

    await test.step("Click Checkout button", async () => {
      await cartPage.clickCheckout();
      await expect(page).toHaveURL(testData.EXPECTED_URLS.checkout_step_one);
    });

    await test.step("Fill checkout info and continue", async () => {
      await checkoutPage.fillCheckoutInfo(firstName, lastName, postalCode);
      await checkoutPage.clickContinue();
      await expect(page).toHaveURL(testData.EXPECTED_URLS.checkout_step_two);
    });

    await test.step("Click Finish", async () => {
      await checkoutPage.clickFinish();
      await expect(page).toHaveURL(testData.EXPECTED_URLS.checkout_complete);
    });

    await test.step("Verify confirmation message", async () => {
      const message = await checkoutPage.getConfirmationMessage();
      expect(message).toBe(testData.CONFIRMATION_MESSAGE);
    });

    await test.step("Verify Back Home navigates to Products page", async () => {
      await checkoutPage.clickBackHome();
      await expect(page).toHaveURL(testData.EXPECTED_URLS.inventory);
    });
  });
});
