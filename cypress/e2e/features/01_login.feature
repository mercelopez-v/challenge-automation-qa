Feature: User Login

  Background:
    Given the user navigates to the login page

  Scenario: Successful login with valid credentials
    When the user logs in with "standard_user" and "secret_sauce"
    Then the user should be redirected to the inventory page

  Scenario: Failed login with incorrect password
    When the user logs in with "standard_user" and "wrong_password"
    Then an error message should be displayed