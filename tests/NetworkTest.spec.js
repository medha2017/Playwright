
//Intercept Examples
const { customtest } = require('../Utils/fixtures');
const {test , expect} = require('@playwright/test');
const fakePayLoadOrders = {data : [], message : "No Orders"};

//Intercept Test to mock empty orders response from API and verify if UI is showing No Orders message.
customtest("Network Response Intercept", async ({authenticatedPage}) => {

//fullfill fake response to the request and verify if UI is showing No Orders message.
    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer*", async route => {

        const response = await route.fetch();
        await route.fulfill({response,json :fakePayLoadOrders});


    })
await authenticatedPage.locator("button[routerlink*='myorders']").click();
//await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer*");
await authenticatedPage.locator(".mt-4").textContent();

//Browser sends request -> API gives response -> Intercept the response -> Modify the response 
// -> Send modified response to browser.

    
})

//Intercept test for security check - verify if hacker is trying to add some other order id in the payload and trying to access it. Verify if API is throwing 401 unauthorized error.
test("Security test request intercept", async ({page}) => {

    const username = 'Neha1220@gmail.com';
    const password = 'Iamthebest@7'
    const products = page.locator('.card-body');
    const productName = 'ADIDAS ORIGINAL';
    const email = 'Neha1220@gmail.com';
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await page.locator('#userEmail').fill(username);
    await page.locator('#userPassword').fill(password);
    await page.locator('#login').click();

    expect (await page.title()).toEqual("Let's Shop"); //Successful Login

    await products.first().waitFor();
    await page.locator("button[routerlink*='myorders']").click();

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*", 
    async route => 
    route.continue({url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b24952fe8731b3270e1dck7"}));

    await page.locator("button:has-text('view')").first().click();

    await expect(page.getByText("You are not authorize to view this order")).toBeVisible();
 

    
})