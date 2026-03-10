class CartPage {
  get cartBadge() {
    return cy.get('.shopping_cart_badge');
  }

  addProduct(productName) {
    cy.contains(productName).parents('.inventory_item').find('button').contains('Add to cart').click();
  }

  removeProduct(productName) {
    cy.contains(productName).parents('.inventory_item').find('button').contains('Remove').click();
  }

  goToCart() {
    cy.get('.shopping_cart_link').click();
  }

  getCartItemName(productName) {
    return cy.get('.cart_list').contains(productName);
  }
}

export default new CartPage();