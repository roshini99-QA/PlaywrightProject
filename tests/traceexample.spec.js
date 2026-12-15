import {test, expect} from '@playwright/test';

test('Demosite automation' , async ({ page }) => {
    await page.goto('https://petstore.octoperf.com/catalog')
    console.log('Page Navigated to Demosite')
    await page.locator('img[src="/images/sm_fish.gif"]').click()
    console.log('Link clicked')
    await page.locator('a[href*=FI-SW-01]').click()
    console.log('Product Item clicked')
    await expect (page).toHaveURL(/FI-SW-01/)

});