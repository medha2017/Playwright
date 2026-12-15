const {test, expect} = require('@playwright/test');
const { sign } = require('node:crypto');
const { text } = require('node:stream/consumers');

test('Browser Context Playwright Test', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy")
    

});

test('Page Context Playwright Test',async ({page}) => {
    const username = page.locator('#username');
    const password = page.locator('#password');
    const signIn =   page.locator('#signInBtn');

    await page.goto("https://Google.com")

    console.log(await page.title());

    await expect(page).toHaveTitle("Google");

    await username.fill("rahulshetty");
    await password.fill("learning");
    await signIn.click();

})

test('SignIn Playwright Test',async ({page}) => {
    const username = page.locator('#username');
    const password = page.locator('#password');
    const signIn =   page.locator('#signInBtn');
    const errorMsg = page.locator("[style*='block']")

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")

    await username.fill("rahulshetty");
    await password.fill("learning");
    await signIn.click();

    console.log(await errorMsg.textContent());
    await expect(errorMsg).toContainText("Incorrect username/password");

})

test('LoggedIn Playwright Test',async ({page}) => {
    const username = page.locator('#username');
    const password = page.locator('#password');
    const signIn =   page.locator('#signInBtn');
    const cardTitles = page.locator(".card-body a");
    

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")

    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await signIn.click();

    //console.log(await cardTitles.first().textContent());
    //await page.waitForLoadState('networkidle')
    await cardTitles.first().waitFor();
    console.log(await cardTitles.allTextContents());

})

test('UI Controls Playwright Test', async ({page}) => {

        const username = page.locator('#username');
        const password = page.locator('#password');
        const signIn = page.locator('#signInBtn');
        const dropdown = page.locator('select.form-control');
        const radioAdmin = page.locator('.radiotextsty').nth(0);
        const radioUser = page.locator('.radiotextsty').nth(1);
        const okayBtn = page.locator('#okayBtn');
        const termsCheck = page.locator('#terms');
        const blinkText1 = page.locator("[href*='documents']");
        


        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

        await dropdown.selectOption("consult")

        await radioAdmin.click();
        
        //expect(page.locator(".radiotextsty").last()).toBeChecked();
        await radioUser.click();
        await okayBtn.click();
        console.log(await radioUser.isChecked());
        await expect(radioUser).toBeChecked();

        await termsCheck.click();
        console.log(await termsCheck.isChecked());
        await expect(termsCheck).toBeChecked();

        await termsCheck.uncheck();
        console.log(await termsCheck.isChecked());
        expect (await termsCheck.isChecked()).toBeFalsy(); //Action is inside that is ischecked so awiat is inside

        await expect(blinkText1).toHaveAttribute("class","blinkingText");
        await expect(blinkText1).toContainText("Free Access to InterviewQues/ResumeAssistance/Material");

})

test.only('Child Window Playwright Script', async ({browser}) => {

    
    const context = await browser.newContext();
    const page = await context.newPage();
    const childPageLink = page.locator("[href*='documents']");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const [childPage] = await Promise.all(
    [
        context.waitForEvent('page'),  //Listen to any new page, should be in listening state before the page is opened
        childPageLink.click(), 
    ]  ) //new page is openeing
    
    const text = await childPage.locator(".red").textContent();
    console.log(text);
    const arrayText = text.split("@");
    console.log(arrayText);
    const domain = arrayText[1].split(" ")[0];

    await page.locator('#username').fill(domain);
    console.log(await page.locator('#username').inputValue());
})