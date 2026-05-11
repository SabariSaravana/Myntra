const {test , expect} = require('@playwright/test');
test('softassertions', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

// select multiple options from the dropdown

    await page.selectOption('//select[@id="colors"]', ['blue', 'red', 'green'])

//Assertions

//1) check number of options in dropdown // count using locator

   const options = await page.locator('#colors option');
   await expect(options).toHaveCount(7);

//2) check number of options in dropdown using js array // toBe using $$ 

    const option = await page.$$('#colors option')
    // console.log("Number of options in dropdown:", option.length);
    await expect(option.length).toBe(7);

//3) check presence of value in dropdown
    const content = await page.locator('//select[@id="colors"]').textContent();
    await expect(content.includes('Green')).toBeTruthy();
    //await expect(content.includes('black')).toBeFalsy();

await page.waitForTimeout(5000);
    
});