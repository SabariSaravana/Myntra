const {test , expect} = require('@playwright/test');
test('softassertions', async({page})=>{

    await page.goto('https://www.demoblaze.com');

    //hard assertion is used to stop the execution if the assertion is failed and it will report the failed assertion at the end of the test

    await expect(page).toHaveTitle('STORE');
    await expect(page).toHaveURL('https://www.demoblaze.com');
    await expect(page.locator("[class='navbar-brand']")).toBeVisible();

    //soft assertion is used to continue the execution even if the assertion is failed and it will report all the failed assertions at the end of the test
    
    await expect.soft(page).toHaveTitle('STORE'); // ('STORE123')  // it will fail but the execution will continue
    await expect.soft(page).toHaveURL('https://www.demoblaze.com');
    await expect.soft(page.locator("[class='navbar-brand']")).toBeVisible();

})