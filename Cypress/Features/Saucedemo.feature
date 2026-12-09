Feature: Compra en SauceDemo

  Background:
    Given visitar la pagina "https://www.saucedemo.com/"

  Scenario: Comprar producto Test.allTheThings() T-Shirt (Red)
    When Ingresar usuario "standard_user" y clave "secret_sauce"
    And Añadir al carrito el producto "Test.allTheThings() T-Shirt (Red)" con precio "$15.99"
    And Realizar la compra
    Then Validar el mensaje "Thank you for your order!" y tomar evidencia