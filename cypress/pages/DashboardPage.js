import BasePage from './BasePage';

class DashboardPage extends BasePage {
  elements = {
    header: () => cy.get('h1'),
    userMenu: () => cy.get('[data-testid="user-menu"]'),
    logout: () => cy.contains('button', /logout/i)
  };

  assertLoaded() {
    this.elements.header().should('contain.text', 'Dashboard');
  }
}

export default new DashboardPage();
