export default class BasePage {
  click(locator) {
    locator().click();
  }
  type(locator, text) {
    locator().clear().type(text);
  }
  visit(path = '/') {
    cy.visit(path);
  }
  shouldContain(locator, text) {
    locator().should('contain.text', text);
  }
}
