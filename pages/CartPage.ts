import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage {
  private readonly inventoryItemNames: Locator;
  private readonly inventoryItemQuantities: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.inventoryItemNames = page.locator('[data-test="inventory-item-name"]');
    this.inventoryItemQuantities = page.locator('[data-test="item-quantity"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async getCartItemNames(): Promise<string[]> {
    const elements = await this.inventoryItemNames.all();
    const names: string[] = [];
    for (const el of elements) {
      names.push(await this.getTextContent(el));
    }
    return names;
  }

  async isItemInCart(itemName: string): Promise<boolean> {
    return (await this.getCartItemNames()).includes(itemName);
  }

  async getFirstItemQuantity(): Promise<string> {
    return await this.getTextContent(this.inventoryItemQuantities.first());
  }

  async clickCheckout(): Promise<void> {
    await this.clickElement(this.checkoutButton);
  }
}
