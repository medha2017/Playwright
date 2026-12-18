

//Sample for API testing with Fixtures and custom test. 
// This is a refactored version of WebAPIPart1.spec.js file. 
// It uses fixtures to create order and login and then verify if order created is showing in history page.

const {test, expect, request} = require('@playwright/test');
const { customtest } = require('../Utils/fixtures');


const loginPayload = {userEmail: "Neha1220@gmail.com", userPassword: "Iamthebest@7"};
const orderPayLoad = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
//let token;
//let orderId;

//create Token and save it for session login.


//Verify if order created is showing in history page
//Precondition - create order - 


customtest('Client App Login', async ({page,createOrder})  => {
//Inject token into local storage and then navigate to the page. This will simulate a logged in user.
//Token is created in the fixture and passed to this test.
    page.addInitScript(value => {

        window.localStorage.setItem('token',value);
    }, createOrder.token);
    
    console.log("Token :", createOrder.token);
    await page.goto("https://rahulshettyacademy.com/client/");


//     Click ORDERs
   
   
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");

   //Scan thorugh list of orders and click on view button for the order created in the fixture.
   await page.locator(".ng-star-inserted tr").filter({hasText: createOrder.orderId}).getByRole("button",{name:"view"}).click();

// Scan through list of orders - long process - not recommended. Use above filter method to find the order and click on view button.
//    for (let i = 0; i < await rows.count(); ++i) {
//       const rowOrderId = await rows.nth(i).locator("th").textContent();
//       if (createOrder.orderId.includes(rowOrderId)) {
//          await rows.nth(i).locator("button").first().click();
//          break;
//       }
//    }
//    const orderIdDetails = await page.locator(".col-text").textContent();
//    //await page.pause();
//    expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy();
 })
