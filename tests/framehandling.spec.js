import {test, expect} from '@playwright/test';

test('@framehand Frame test', async ({page}) => {
    await page.goto('https://vinothqaacademy.com/iframe/');
// locator - used to locate element inside page
// frameLocator - used to locate element inside page
const frame = page.frameLocator('iframe[name="registeruser"]');
await frame.getByLabel ('First Name').fill('Rosh');
console.log (frame.url)


});