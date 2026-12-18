
//API validations for authenticating the page and create order.
const {test, expect, request} = require('@playwright/test')


const loginPayload = {userEmail: "Neha1220@gmail.com", userPassword: "Iamthebest@7"};
const orderPayLoad = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let token;
let orderId;

//create Token and save it for session login.
test.beforeAll( async() =>
{
   //Login API 
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {data : loginPayload}) //200, 201

    expect(loginResponse.ok()).toBeTruthy();

    const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;
    //console.log(token);

      
   //Create Order API

   const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
   {
      data : orderPayLoad,
      headers : {
            'Authorization' : token,
            'Content-type'  : 'application/json'
      },
   });

   const orderResponseJson = await orderResponse.json(); 
   console.log(orderResponseJson) 
   orderId = orderResponseJson.orders[0]; 


});



//Verify if order created is showing in history page
//Precondition - create order - 


test('Client App Login', async ({page})  => {

   //Token injected into local storage and then navigate to the page. This will simulate a logged in user.
   //Token created in the beforeAll hook and passed to this test. 
   page.addInitScript(value => {

        window.localStorage.setItem('token',value);
    }, token);
    
    await page.goto("https://rahulshettyacademy.com/client/");


//     Click ORDERs
   
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");

// Scan through list of orders 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   //await page.pause();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
 })
