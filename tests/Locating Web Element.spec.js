const {test, expect} = require('@playwright/test');
test('homepage', async ({page})=>{
  //demoblazer //orangehrm
//search the url
  await page.goto('https://opensource-demo.orangehrmlive.com/');
  await expect(page).toHaveTitle('OrangeHRM');

//click on login link
  await page.locator("//a[@id='login2']").click();
  await page.waitForTimeout(3000);a

//fill the username and password
    // await page.locator("//input[@id='loginusername']").fill("sabari");
  await page.fill("//input[@id='loginusername']",'sabari');
  await page.fill("//input[@id='loginpassword']",'123456');
  await page.click("(//button[@onclick='logIn()'])");
  await page.waitForTimeout(3000);
  const logoutlink =await page.locator("//a[@id='logout2']");
  await expect(logoutlink).toBeVisible();

//select all the links in the page of homepage like contact,about us,cart,login,signup and also the categories like phones,laptops,monitors
  const links = await page.$$('a');
  for(const link of links)
  {
    const linktext = await link.textContent();
    console.log(linktext);
  }

//select all the products in the page
      // await page.waitForSelector("//div[@id='tbodyid']//div//h4//a"); ------> wait for the products to be visible 

  const products = await page.$$("//div[@id='tbodyid']//div//h4//a");
  for(const product of products)
  {
    const productText = await product.textContent();
    console.log(productText);
  }

//getbyalttext is used to get the text of the image
  const logo = await page.getByAltText('company-branding')
  await expect(logo).toBeVisible();
  await page.waitForTimeout(3000);

// getbyplaceholder is used to get the text of the input field
  await page.getByPlaceholder('Username').fill('sabari');
  await page.getByPlaceholder('Password').fill('123456');

//getbyrole is used to get the text of the submit button
  await page.getByRole('button', { type : "submit"}).click();

//getbytext is used to get the text of the element
  const welcomeText = await page.getByText('Welcome sabari');
  await expect(welcomeText).toBeVisible();

//getbylabel is used to get the text of the label
  const rememberMeCheckbox = await page.getByLabel('Remember me');
  await rememberMeCheckbox.check();

//getbytitle is used to get the text of the title
  const title = await page.getByTitle('OrangeHRM');
  await expect(title).toBeVisible();

//getbytestid is used to get the text of the element by using the data-testid attribute
  const testIdElement = await page.getByTestId('test-id-example');
  await expect(testIdElement).toBeVisible();
  
await page.close();
});
  
