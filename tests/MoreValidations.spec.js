
const {test, expect} = require('@playwright/test')

test('Extra Validations for hidden Elements', async ({page}) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    //await page.goto("https://Google.com");
    //await page.goBack();
    //await page.goForward();

    await expect( page.locator("#displayed-text")).toBeVisible();

    await page.locator('#hide-textbox').click();
    await expect( page.locator("#displayed-text")).toBeHidden();

    await page.locator('#show-textbox').click();
    await expect( page.locator("#displayed-text")).toBeVisible();

    page.on('dialog', dialog => dialog.accept());
    await page.locator("#confirmbtn").click();

    await page.locator("#mousehover").hover();

    const framesPage = page.locator('#courses-iframe');
    const link = framesPage.locator("li a[href*='lifetime-access']")
    await link.isVisible();
    await link.click();
    const textCheck = await framesPage.locator("h2").textContent();
    console.log(textCheck.split(" ")[1]);



})