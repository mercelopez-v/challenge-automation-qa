import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import cartPage from "../../pages/cartPage";

When("the user adds {string} to the cart", (productName) => {
  cartPage.addProduct(productName);
});

When("the user removes {string} from the cart", (productName) => {
  cartPage.removeProduct(productName);
});

Then("the cart badge should show {string}", (count) => {
  cartPage.cartBadge.should('contain', count);
});

Then("the cart badge should not be visible", () => {
  cartPage.cartBadge.should('not.exist');
});

Then("the product {string} should be in the cart", (productName) => {
  cartPage.goToCart();
  cartPage.getCartItemName(productName).should('be.visible');
});