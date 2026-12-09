import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import loginPage from "../Pages/LoginPage.js";
import inventoryPage from "../Pages/InventarioPage.js";
import checkoutPage from "../Pages/CheckoutPage.js";

// Hook equivalente a beforeEach para interceptar peticiones de red del flujo
Before(() => {
  cy.intercept("**").as("allRequests");
});

// Background: Given visitar la pagina "https://www.saucedemo.com/"
Given("visitar la pagina {string}", (url) => {
  loginPage.visit(url);
});

// When Ingresar usuario "standard_user" y clave "secret_sauce"
When("Ingresar usuario {string} y clave {string}", (username, password) => {
  loginPage.login(username, password);
});

// And Añadir al carrito el producto "Test.allTheThings() T-Shirt (Red)" con precio "$15.99"
When("Añadir al carrito el producto {string} con precio {string}", (productName, price) => {
  inventoryPage.selectProductAndAddToCart(productName, price);
  inventoryPage.goToCart();
});

// And Realizar la compra
When("Realizar la compra", () => {
  checkoutPage.proceedAndCompleteCheckout(
    "Test.allTheThings() T-Shirt (Red)",
    "Rosa",
    "Nuñez",
    "110111"
  );
});

// Then Validar el mensaje "Thank you for your order!" y tomar evidencia
Then("Validar el mensaje {string} y tomar evidencia", (expectedMessage) => {
  checkoutPage.validateOrderConfirmation(expectedMessage);
});