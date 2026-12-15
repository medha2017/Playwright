
/* ASSIGNMENT - #01
Explain the difference between the core Playwright package and the Playwright test runner package.
The main difference is:
- playwright is the core browser automation library. It provides APIs to control browsers such as Chromium, Firefox, and WebKit.
- @playwright/test is the Playwright test runner framework. It uses the core Playwright library and adds features to write, execute, organize, and report automated tests.

    1. Core Playwright package (playwright)
    The core package provides browser automation capabilities.

    It allows you to:
    - Launch browsers.
    - Open and navigate web pages.
    - Click buttons and links.
    - Enter text into fields.
    - Interact with dropdowns.
    - Capture screenshots.
    - Handle browser tabs and windows.
    - Intercept network requests.
    - Automate user workflows.

    2. Playwright Test package (@playwright/test)
    This package provides everything needed to build and execute an automated testing framework.

    In addition to browser automation, it provides:
    - test() – Defines individual test cases.
    - expect() – Performs assertions.
    - Fixtures – Provides reusable test setup and teardown.
    - Hooks – Supports beforeEach, afterEach, beforeAll, and afterAll.
    - Parallel execution – Runs tests simultaneously.
    - Retries – Reruns failed tests.
    - HTML reports – Generates test execution reports.
    - Projects – Runs tests across multiple browsers and configurations.
    - Screenshots and videos – Captures test execution evidence.
*/

const {test, expect} = require('@playwright/test')

test.only('Assignment01', async ({page}) => {
    const email = 'Neha27@ggg.com';
    const password = 'Prank@123'
    const emailLocator = page.locator('#email')
    const pwdLocator = page.locator('#password')
    const login = page.locator('#login-btn');

    //Load Page and validate
    await page.goto(' https://eventhub.rahulshettyacademy.com');
    expect(await page.title()).toMatch('EventHub — Discover & Book Events');
    expect(await page.locator("h3:has-text('Sign in to EventHub')").isVisible());
    expect(await page.getByPlaceholder('you@email.com'));
    expect(await login.isVisible());
    expect(await login.textContent()).toMatch('Sign In');
    await expect(page).toHaveURL(/login/);
    
    // Login 
    await emailLocator.fill(email);    
    await pwdLocator.fill(password);    
    await login.click();


})

