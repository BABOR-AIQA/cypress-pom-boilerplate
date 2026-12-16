import BasePage from './BasePage';

class LoginPage extends BasePage {
  elements = {
    usernameInput: () => cy.get('#username'),
    passwordInput: () => cy.get('#password'),
    loginButton: () => cy.get('button[type="submit"]'),
    errorMessage: () => cy.get('.error-message')
  };

  open() {
    this.visit('/login');
  }

  login(username, password) {
    this.type(this.elements.usernameInput, username);
    this.type(this.elements.passwordInput, password);
    this.click(this.elements.loginButton);
  }
}

export default new LoginPage();
