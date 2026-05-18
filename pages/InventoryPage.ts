import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class InventoryPage extends BasePage {
  private readonly cartBadge: Locator;
  private readonly cartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  private toDataTestId(productName: string): string {
    return productName.toLowerCase().replace(/\s+/g, "-");
  }

  async addProductToCart(productName: string): Promise<void> {
    const addButton = this.page.locator(`[data-test="add-to-cart-${this.toDataTestId(productName)}"]`);
    await this.clickElement(addButton);
  }

  async isRemoveButtonVisible(productName: string): Promise<boolean> {
    const removeButton = this.page.locator(`[data-test="remove-${this.toDataTestId(productName)}"]`);
    return await this.isElementVisible(removeButton);
  }

  async getCartBadgeCount(): Promise<string> {
    return await this.getTextContent(this.cartBadge);
  }

  async navigateToCart(): Promise<void> {
    await this.clickElement(this.cartLink);
  }

  async getFirstProductName(): Promise<string> {
    const firstItem = this.page.locator('[data-test="inventory-item-name"]').first();
    return await this.getTextContent(firstItem);
  }
}
