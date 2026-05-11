const {test , expect} = require('@playwright/test');
test('Inputbox', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');

// radiobuttons locator

//await page.check('//input[@id="male"]'); // another way to check the radiobutton
await page.locator('//input[@value="male"]').check(); // male
await expect(page.locator('//input[@value="male"]')).toBeChecked();
await expect(await page.locator('//input[@value="male"]').isChecked()).toBeTruthy(); // male

await expect(await page.locator('//input[@value="female"]').isChecked()).toBeFalsy(); // female
await page.waitForTimeout(5000);    

});