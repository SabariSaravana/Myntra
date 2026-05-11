const {test , expect} = require('@playwright/test');
test('DropDown', async ({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
await page.waitForTimeout(3000);
//multiple ways to select the option from the dropdown
await page.locator('//select[@id="country"]').selectOption({label:'India'}); //label //visible text
await page.locator('//select[@id="country"]').selectOption('India');  // visible text
await page.locator('//select[@id="country"]').selectOption({value:'India'}); // value
await page.locator('//select[@id="country"]').selectOption({index:2}); // index       
await page.selectOption('//select[@id="country"]','India'); // another way to select the option from the dropdown
//Assertions for dropdown  
//1) CHECK THE NUMBER OF OPTIONS IN THE DROPDOWN  //APPROACH 1 
const options = await page.locator('#country option'); // to locate all the options in the dropdown
await expect(options).toHaveCount(10); // to verify the number of options in the dropdown

//2) CHECK THE NUMBER OF OPTIONS IN THE DROPDOWN  //APPROACH 2 
const option = await page.$$('#country option'); // another way to locate all the options
console.log("Number of options:", option.length ); // to print the number of options in the dropdown
await expect(option.length).toBe(10); // anaother way

//3) CHECK PRESENCE OF VALUE IN THE DROPDOWN //APPROACH 1
const allTexts = await page.locator('#country option').allTextContents(); // to get all option texts
await expect.soft(allTexts.includes('India')).toBeTruthy(); // to verify the presence of the value in the dropdown

//4) CHECK PRESENCE OF VALUE IN THE DROPDOWN //APPROACH 2    // using lopping 
const option1 = await page.$$('#country option'); // to locate all the options in the dropdown
let status = false;
for(const option of option1)
    {
        //console.log(await option.textContent());
    const value= await option.textContent(); // to get the text of each option
    if(value.includes('India'))
        {
            status = true;
            break;
        }
    }
    await expect(status).toBeTruthy(); // to verify the presence of the value in the dropdown
    
//5) this is not an assertion but to select the option from the dropdown using lopping
const option2 = await page.$$('#country option')
for(const option of option2)
    {
        const value = await option.textContent();
        console.log(value);
        if(value.includes('India'))
        {
            await page.selectOption('#country', value); // to select the option from the dropdown
            break;
        }
    }


});