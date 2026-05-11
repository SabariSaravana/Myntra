import{test} from '@playwright/test';
test('myntra price',async({page}) => {
await page.goto('https://www.myntra.com/');
await page.waitForTimeout(3000);

await page.locator('//div[@data-reactid="20"]').hover();
await page.waitForTimeout(3000);
await page.locator('//div[@data-reactid="20"]/descendant::li[@data-reactid="30"]').click();
await page.waitForTimeout(3000);
const cou =  await page.locator('//li[@class = "product-base"]').count();
console.log('number of t.shirt :' +cou);
const totalprices = await page.locator('//li[@class="product-base"]/descendant::div[@class="product-price"]').count();    
console.log('Total prices: '+totalprices);
const namesText = await page.locator('//li[@class="product-base"]/descendant::div[@class="product-productMetaInfo"]/descendant::h3[@class="product-brand"]').count();
console.log("count Of discount prices:",+namesText);
const pricesText = await page.locator('//li[@class="product-base"]/descendant::div[@class="product-price"]/descendant::span[@class="product-discountedPrice"]').allTextContents();
console.log("Prices array:", pricesText);
const minIndex = pricesText.reduce((minIdx, curr, idx) => {
const minVal = parseFloat(pricesText[minIdx].replace(/[^\d.]/g, ''));
const currVal = parseFloat(curr.replace(/[^\d.]/g, ''));
return currVal < minVal ? idx : minIdx;
}, 0);
const minPriceText = pricesText[minIndex];
console.log("Minimum price (original format):", minPriceText);
const productName = await page.locator('//li[@class="product-base"]').nth(minIndex).locator('//h3[@class="product-brand"]').textContent();
if(productName == minPriceText){
console.log("Minimum price and product name are the same:", minPriceText);
}
 });