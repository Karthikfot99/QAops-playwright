 const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager');

test.beforeAll(() => {
  console.log("i am the first");
});

test('Client app login and checkout', async ({ page }) => {
  const poManager = new POManager(page);

  const username = "anshika@gmail.com";
  const password = "Iamking@000";
  const productName = 'Zara Coat 4';

  const loginPage = poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(username, password);

  const dashboardPage = poManager.getDashboardPage();
  await dashboardPage.searchProductAddCart(productName);
  await dashboardPage.navigateToCart();

  const cartPage = poManager.getCartPage();
  await cartPage.VerifyProductIsDisplayed(productName);
  await cartPage.Checkout();
});
 
 
 
 

