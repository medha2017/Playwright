
const {test, expect} = require('@playwright/test')

    
    const username = 'Neha1220@gmail.com';
    const password = 'Iamthebest@7'
    let webContext;

    test.beforeAll( async({browser}) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator('#userEmail').fill(username);
    await page.locator('#userPassword').fill(password);
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');

    //console.log("Current URL:", page.url());
    console.log(
        "Login successful:",
        await page.locator('button[routerlink="/dashboard/myorders"]').isVisible()
    );
    console.log(
        "Local Storage:",
        await page.evaluate(() => Object.entries(localStorage))
    );
    await context.storageState({path: 'state.json'});
    webContext = await browser.newContext({storageState:'state.json'});

})

test ('Product Catalogue Read', async () => {

    // const username = 'Neha1220@gmail.com';
    // const password = 'Iamthebest@7'
    const email = 'Neha1220@gmail.com';
    const productName = 'ADIDAS ORIGINAL';

    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    const products = page.locator('.card-body');

    
    expect (await page.title()).toEqual("Let's Shop"); //Successful Login

    await products.first().waitFor();
    const productsCount = await products.count();
    console.log('Products Count is ', productsCount )
    //console.log(await products.nth(1).textContent())
    for(let i=0; i < productsCount; i++)
    {
       if (productName === await products.nth(i).locator("b").textContent())
       {
            await products.nth(i).locator("text= Add To Cart").click();
            break;
       }
    }

    // Click Cart
    await page.locator("[routerlink*='cart']").click();

    //Cart itmes page validation
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click(); 

    await page.locator("div img").first().waitFor();
    const text12 = await page.locator('.payment__type').nth(0).textContent()
    console.log('Text is ' , text12);
    expect (page.locator('.payment__type').nth(0)).toHaveText('Credit Card');
    expect (page.locator('.payment__type').nth(0)).toBeEnabled();

   expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
   await page.locator(".action__submit").click();

   const credit_card = await page.locator('.form__cc input').nth(0).inputValue();
   expect ((await page.locator('.form__cc input').nth(0).inputValue()).match("4542 9931 9292 2293")); 
   await page.locator('.form__cc input').nth(1).fill('123');
   await page.locator('.form__cc input').nth(2).fill('Neha Atre');
   await page.locator('.form__cc input').nth(3).fill('Coupon'); 

   await page.locator('select.input').first().selectOption('01');
   await page.locator('select.input').last().selectOption('30');

   console.log(await page.locator('select.input').first().inputValue());
   console.log(await page.locator('select.input').last().inputValue());

     await page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 }) 
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }

   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderId);

   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");


   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
})
