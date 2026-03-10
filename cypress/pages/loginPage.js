class LoginPage {
  elements = {
    usernameInput: () => cy.get('[data-test="username"]'),
    passwordInput: () => cy.get('[data-test="password"]'),
    loginBtn: () => cy.get('[data-test="login-button"]'),
    errorMessage: () => cy.get('[data-test="error"]')
  }

  visit() {
    cy.visit("https://www.saucedemo.com/");
  }

  submitLogin(username, password) {
    if (username) this.elements.usernameInput().type(username);
    if (password) this.elements.passwordInput().type(password);
    this.elements.loginBtn().click();
  }

  getErrorMessage() {
    return this.elements.errorMessage();
  }
}
export default new LoginPage();