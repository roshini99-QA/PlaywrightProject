const {test,expect} = require ('@playwright/test')

test('navigation to site', async ({page}) => {
await page.goto("https://www.google.com")
}); 