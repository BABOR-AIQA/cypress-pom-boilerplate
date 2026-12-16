import LoginPage from '../pages/LoginPage';
import 'cypress-mochawesome-reporter/register';

Cypress.Commands.add('uiLogin', (username, password) => {
  LoginPage.open();
  LoginPage.login(username, password);
});

// example API login placeholder
Cypress.Commands.add('apiLogin', (username, password) => {
  cy.request('POST', '/api/login', { username, password })
    .its('status')
    .should('eq', 200);
});
