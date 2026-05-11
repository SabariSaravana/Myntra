const {test, expect} = require('@playwright/test');
test('Assertion',async ({page}) =>{
// open the url
await page.goto('https://demo.nopcommerce.com/register');
// toHaveURL()    is used to verify the url
await expect(page).toHaveURL('https://demo.nopcommerce.com/register');
// toHaveTitle()  is used to verify the title of the page
await expect(page).toHaveTitle('nopCommerce demo store. Register');
// toBeVisible()  is used to verify the visibility of the element
const LogoElement = await page.locator('.header-logo');
await expect(LogoElement).toBeVisible();
// toBeEnabled()  is used to verify the element is enabled or not
const SearchBox = await page.locator("[id='small-searchterms']");
await expect(SearchBox).toBeEnabled();
// tobeChecked()  is used to verify the checkbox is checked or not
const MaleRadioButton = await page.locator("[id='gender-male']");
await MaleRadioButton.check();
await expect(MaleRadioButton).toBeChecked();
//tobechecked()   is used to verify the checkbox is checked or not
const NewsletterCheckbox = await page.locator("[class='form-check-input']");
await expect(NewsletterCheckbox).toBeChecked();
//tohaveattribute()  is used to verify the attribute of the element
const SearchButton = await page.locator("[id='register-button']");
await expect(SearchButton).toHaveAttribute('type','submit');    
// toHaveText()  is used to verify the text of the element
await expect(page.locator("//div[@class='page-title']/h1")).toHaveText('Register'); // full text match
// tocontaintext() is used to verify the text of the element
await expect(page.locator("//div[@class='page-title']/h1")).toContainText('Reg'); // partial text match
//tohavevalue(VALUE) is used to verify the value of the element
const EmailInput = await page.locator("(//input[@type='email'])[1]");
await EmailInput.fill('sabari@test.com');
await expect(EmailInput).toHaveValue('sabari@test.com');
})