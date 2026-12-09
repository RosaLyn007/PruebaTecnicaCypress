class LoginPage {
  // Selectores del formulario de inicio de sesión
  elements = {
    usernameInput: () => cy.get('[data-test="username"]'),
    passwordInput: () => cy.get('[data-test="password"]'),
    loginButton: () => cy.get('[data-test="login-button"]'),
  };

  /**
   * Navega a la URL indicada y valida respuesta de red con cy.request()
   */
  visit(url) {
    cy.request(url).its("status").should("eq", 200);
    cy.visit(url);
  }

  /**
   * Diligencia credenciales y ejecuta el inicio de sesión
   */
  login(username, password) {
    this.elements.usernameInput().should("be.visible").clear().type(username);
    this.elements.passwordInput().should("be.visible").clear().type(password);
    this.elements.loginButton().should("be.enabled").click();
  }
}

export default new LoginPage();