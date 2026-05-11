import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.myntra.com/');
  await page.locator('#desktop-header-cnt').getByRole('link', { name: 'Men', exact: true }).click();
  await expect(page.locator('#desktop-header-cnt').getByRole('link', { name: 'Men', exact: true })).toBeVisible();

  await page.getByRole('link', { name: 'T-Shirts', exact: true }).click();
  await expect(page.getByRole('link', { name: 'Toodle Plus Plus Size Polo' })).toBeVisible();

  await page.getByText('Lounge Tshirts(1137)').click();
  await expect(page.getByRole('link', { name: 'DAMENSCH Men Colourblocked' })).toBeVisible();

  await page.getByText('U.S. Polo Assn.(428)').click();
  await expect(page.getByRole('link', { name: 'U.S. Polo Assn. Men Blue &' })).toBeVisible();

  await page.getByText('Navy Blue (70)').click();
  await expect(page.getByRole('link', { name: 'U.S. Polo Assn. Men Navy Blue & White Printed Round Neck Athleisure T-shirt U.S' })).toBeVisible();

  await page.getByText('10% and above').click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'U.S. Polo Assn. Men Navy Blue & White Printed Round Neck Athleisure T-shirt U.S' }).click();
  const page1 = await page1Promise;
  await expect(page1.getByRole('region', { name: 'Video Player' })).toBeVisible();

  await page1.getByRole('button', { name: 'M' }).click();
  await page1.getByText('ADD TO BAG').click();
});