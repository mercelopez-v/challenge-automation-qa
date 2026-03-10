Feature: Cart Management

  Background:
    Given the user navigates to the login page
    When the user logs in with "standard_user" and "secret_sauce"

  Scenario: Add product to cart successfully
    When the user adds "Sauce Labs Backpack" to the cart
    Then the cart badge should show "1"

  Scenario: Remove product from cart
    When the user adds "Sauce Labs Backpack" to the cart
    And the user removes "Sauce Labs Backpack" from the cart
    Then the cart badge should not be visible