import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import loginPage from "../../pages/loginPage";

Given("the user navigates to the login page", () => {
  loginPage.visit();
});

When("the user logs in with {string} and {string}", (username, password) => {
  loginPage.submitLogin(username, password);
});

Then("the user should be redirected to the inventory page", () => {
  cy.url().should("include", "/inventory.html");
});

Then("an error message should be displayed", () => {
  loginPage.getErrorMessage().should("be.visible");
});