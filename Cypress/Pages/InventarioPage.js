class InventoryPage {
  elements = {
    inventoryContainer: () => cy.get('[data-test="inventory-container"]'),
    inventoryItems: () => cy.get('[data-test="inventory-item"]'),
    shoppingCartBadge: () => cy.get('[data-test="shopping-cart-badge"]'),
    shoppingCartLink: () => cy.get('[data-test="shopping-cart-link"]'),
  };

  /**
   * Busca el producto por nombre, valida su precio y lo agrega al carrito
   */
  selectProductAndAddToCart(productName, expectedPrice) {
    this.elements.inventoryContainer().should("be.visible");

    this.elements
      .inventoryItems()
      .contains('[data-test="inventory-item-name"]', productName)
      .parents('[data-test="inventory-item"]')
      .within(() => {
        cy.get('[data-test="inventory-item-price"]').should("have.text", expectedPrice);
        cy.contains("button", "Add to cart").click();
      });

    this.elements.shoppingCartBadge().should("be.visible").and("have.text", "1");
  }

  goToCart() {
    this.elements.shoppingCartLink().click();
  }
}

export default new InventoryPage();