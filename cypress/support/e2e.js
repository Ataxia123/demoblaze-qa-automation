import 'cypress-mochawesome-reporter/register';

// Las evidencias muestran lo que ve el usuario, no la página completa unida por scroll.
Cypress.Screenshot.defaults({ capture: 'viewport' });
