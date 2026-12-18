

const {expect} = require('@playwright/test');
const {customtest} = require("../Utils/fixtures.js");


customtest("Fixtures Demo", async({authenticatedPage,createOrder,testDataForOrder}) => {

    //login to application
    //Create Order
    //Verify if order is created from History Page.
   await authenticatedPage.goto("https://rahulshettyacademy.com/client/")
   await authenticatedPage.locator("button[routerlink*='myorders']").click();
   await authenticatedPage.locator("tbody").waitFor();

   await expect(authenticatedPage.getByText(createOrder)).toBeVisible();


})