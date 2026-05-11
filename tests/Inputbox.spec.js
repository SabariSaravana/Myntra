const {test , expect} = require('@playwright/test');
test('Inputbox', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');

//Inputbox locator is used to identify the input box element on the webpage and perform actions on it like filling the input box, clearing the input box, etc.

await expect(page.locator("//input[@id='name']")).toBeVisible();
await expect(page.locator("//input[@id='name']")).toBeEnabled();
await expect(page.locator("//input[@id='name']")).toBeEmpty();
await expect(page.locator("//input[@id='name']")).toBeEditable();

await page.locator("//input[@id='name']").fill('Sabari');
//await page.fill(("//input[@id='name']", 'Sabari');  // another way to fill the input box
await page.waitForTimeout(3000);



})