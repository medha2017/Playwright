
/* ASSIGNMENT 02
- Page Fixture: The page fixture provides a ready-to-use browser page (tab) for writing and executing test actions without manually launching a browser or creating a page.
- Browser Context: A browser context is an independent browser session container. It manages session-specific data such as cookies, local storage, and permissions.
- Fresh Context: A fresh browser context starts with isolated state, meaning it does not share cookies, local storage, or session data with other contexts.
*/

const {test, expect} = require('@playwright/test')

test('Assignment 02', async ({browser,page}) => {
    
    const email = 'beginner@sample.com';
    const emailLocator = page.locator('#email')
    
    const pwdLocator = page.locator('#password')
    const login = page.locator('#login-btn');

    //Write a smoke test that opens /login using the configured base URL (not a hard-coded full URL for that navigation).
    //Assert the page title matches EventHub, the email field is visible, and the Sign In button is visible.
    await page.goto('/login');
    await expect(page).toHaveURL(/.*\/login/);

    expect(await page.title()).toMatch('EventHub — Discover & Book Events');
    expect(await page.locator("h3:has-text('Sign in to EventHub')").isVisible());
    expect(await login.isVisible());

    //In another check, use the built-in page fixture to open the login page, 
    // fill the email field with beginner@sample.com, and confirm the same field still shows that value.
    await emailLocator.fill(email); 
    expect(await emailLocator.inputValue()).toEqual(email);

    //In the same flow, create a fresh isolated browser context and page, open the login page with the full 
    // application URL, and confirm the Sign in to EventHub heading is visible while the email field starts empty.
    const context = await browser.newContext();
    const newPage = await context.newPage();
    const emailLocatorNew = newPage.locator('#email')

    newPage.goto('https://eventhub.rahulshettyacademy.com');
    expect(await newPage.locator("h3:has-text('Sign in to EventHub')").isVisible());
    expect(await emailLocatorNew.inputValue()).toEqual('');
    await browser.close();


})