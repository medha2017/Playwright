
//Fixtures to authenticate page and create order. This will be used in the test file WebAPIPart1_Refactored.spec.js
const base = require('@playwright/test');
const {request} = require('@playwright/test');
const username = 'Neha1220@gmail.com';
const password = 'Iamthebest@7';
const loginPayload = {userEmail: "Neha1220@gmail.com", userPassword: "Iamthebest@7"};
const orderPayLoad = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};

exports.customtest = base.test.extend(
    {
        authenticatedPage : async({browser}, use) =>
        {

            const context = await browser.newContext();
            const page = await context.newPage();
            await page.goto("https://rahulshettyacademy.com/client/");
            await page.locator('#userEmail').fill(username);
            await page.locator('#userPassword').fill(password);
            await page.locator('#login').click();
            await page.waitForLoadState('networkidle');
            //console.log(
            //"Login successful:",
            await page.locator('button[routerlink="/dashboard/myorders"]').isVisible();
           // );
            await use(page);

            //Tear Down this code executes after the main function execution is complete.
            //mostly used to close context or DB connections etc.
            
        },

        createOrder : async({}, use) =>
        {
               //Login API 
                const apiContext = await request.newContext();
                const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
                {data : loginPayload}) //200, 201
            
                const loginResponseJson = await loginResponse.json();
                const token = loginResponseJson.token;
                console.log("Create Order Token : ",token);
            
                  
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
               const orderId = orderResponseJson.orders[0]; 

               await use({orderId, token});
        },

        testDataForOrder : {
            productName : 'ADIDAS ORIGINAL',
            userEmail:"Neha1220@gmail.com",
            userPassword:"Iamthebest@7"
        }
    }
)
