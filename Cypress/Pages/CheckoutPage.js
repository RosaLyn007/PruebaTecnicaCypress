class CheckoutPage {
  elements = {
    cartItemName: () => cy.get('[data-test="inventory-item-name"]'),
    checkoutButton: () => cy.get('[data-test="checkout"]'),
    firstNameInput: () => cy.get('[data-test="firstName"]'),
    lastNameInput: () => cy.get('[data-test="lastName"]'),
    postalCodeInput: () => cy.get('[data-test="postalCode"]'),
    continueButton: () => cy.get('[data-test="continue"]'),
    finishButton: () => cy.get('[data-test="finish"]'),
    completeHeader: () => cy.get('[data-test="complete-header"]'),
  };

  /**
   * Verifica el producto  y finaliza la orden
   */
  proceedAndCompleteCheckout(productName, firstName, lastName, postalCode) {
    this.elements.cartItemName().should("contain.text", productName);
    this.elements.checkoutButton().should("be.enabled").click();

    this.elements.firstNameInput().should("be.visible").type(firstName);
    this.elements.lastNameInput().should("be.visible").type(lastName);
    this.elements.postalCodeInput().should("be.visible").type(postalCode);
    this.elements.continueButton().click();
    this.elements.finishButton().should("be.visible").click();
  }

  /**
   * Valida el mensaje final  y toma captura
   */
  validateOrderConfirmation(expectedMessage) {
    this.elements.completeHeader().should("be.visible").and("have.text", expectedMessage);
    cy.screenshot("compra_exitosa_saucedemo");
  }
}

export default new CheckoutPage();