import { test, expect } from "../pomFixtures";

test.describe("Add Product to Cart", () => {
  test("standard_user should be able to add one product to cart", async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    testData,
  }) => {
    let selectedProduct: string;

    await test.step("Login as standard_user", async () => {
      await loginPage.loginAs(testData.USERS.standard_user.username, testData.USERS.standard_user.password);
      await expect(page).toHaveURL(testData.EXPECTED_URLS.inventory);
    });

    await test.step("Select one product and click Add to Cart", async () => {
      selectedProduct = await inventoryPage.getFirstProductName();
      await inventoryPage.addProductToCart(selectedProduct);
      expect(
        await inventoryPage.isRemoveButtonVisible(selectedProduct),
        `Remove button should be visible for ${selectedProduct}`,
      ).toBeTruthy();
    });

    await test.step("Verify cart badge count is 1", async () => {
      const cartBadgeCount = await inventoryPage.getCartBadgeCount();
      expect(cartBadgeCount, "Cart badge should show 1").toBe("1");
    });

    await test.step("Navigate to Cart page", async () => {
      await inventoryPage.navigateToCart();
      await expect(page).toHaveURL(testData.EXPECTED_URLS.cart);
    });

    await test.step("Verify product appears in cart", async () => {
      expect(
        await cartPage.isItemInCart(selectedProduct),
        `"${selectedProduct}" should be in the cart`,
      ).toBe(true);
    });

    await test.step("Verify quantity equals 1", async () => {
      const quantity = await cartPage.getFirstItemQuantity();
      expect(quantity, "Cart item quantity should be 1").toBe("1");
    });

    await test.step("Verify product name matches selected item", async () => {
      const cartItems = await cartPage.getCartItemNames();
      expect(cartItems, `Cart should contain "${selectedProduct}"`).toContain(selectedProduct);
    });
  });
});
