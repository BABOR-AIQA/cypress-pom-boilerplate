import LoginPage from '../../pages/LoginPage';
import DashboardPage from '../../pages/DashboardPage';

describe('Login - POM', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('logs in with valid credentials (fixture)', () => {
    cy.fixture('users').then((u) => {
      LoginPage.login(u.valid.username, u.valid.password);
    });
    cy.url().should('include', '/dashboard');
    DashboardPage.assertLoaded();
  });

  it('shows an error for invalid credentials', () => {
    LoginPage.login('invalidUser', 'invalidPass');
    LoginPage.elements.errorMessage().should('be.visible');
  });
});
