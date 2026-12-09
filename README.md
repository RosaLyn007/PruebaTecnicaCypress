# Automatización E2E - SauceDemo

Proyecto de automatización del flujo de compra en [SauceDemo](https://www.saucedemo.com/) utilizando **Cypress**, **Cucumber (BDD)** y el patrón **Page Object Model (POM)**.

## Estructura del proyecto

- `Cypress/Features/` — Escenarios de prueba escritos en Gherkin (`Saucedemo.feature`).
- `Cypress/Pages/` — Clases Page Object (`LoginPage.js`, `InventarioPage.js`, `CheckoutPage.js`).
- `Cypress/StepsDefinitions/` — Definición de pasos en JavaScript (`Saucedemo_steps.js`).
- `evidencias/screenshots/` — Capturas de pantalla generadas al finalizar la compra.

## Requisitos

- Node.js instalado
- Navegador Google Chrome

## Instalación y ejecución

1. Clonar el repositorio e instalar las dependencias:
   ```bash
   git clone [https://github.com/RosaLyn007/PruebaTecnicaCypress.git](https://github.com/RosaLyn007/PruebaTecnicaCypress.git)
   cd PruebaTecnicaCypress
   npm install
