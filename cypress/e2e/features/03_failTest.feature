Feature: Intentionally failing test

  Scenario: This test should fail
    Given the user navigates to the login page
    When the user logs in with "standard_user" and "secret_sauce"
    When the user adds "Sauce Labs Backpack" to the cart
    Then the cart badge should show "15"