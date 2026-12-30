export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.items = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.sortMenu = page.getByTestId('product-sort-container');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  // Finds the card of one product from its name.
  item(name) {
    return this.items.filter({ has: this.page.getByText(name, { exact: true }) });
  }

  async addToCart(name) {
    await this.item(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeFromCart(name) {
    await this.item(name).getByRole('button', { name: 'Remove' }).click();
  }

  async sortBy(label) {
    await this.sortMenu.selectOption({ label });
  }

  async openProduct(name) {
    await this.item(name).getByText(name, { exact: true }).click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async openMenu() {
    await this.page.getByRole('button', { name: 'Open Menu' }).click();
  }

  async logout() {
    await this.openMenu();
    await this.page.getByTestId('logout-sidebar-link').click();
  }

  async resetAppState() {
    await this.openMenu();
    await this.page.getByTestId('reset-sidebar-link').click();
  }
}
