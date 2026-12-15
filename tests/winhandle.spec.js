import {test, expect} from '@playwright/test';

test ('@window Handling windows',async ({page, context}) => {
   const url = 'https://www.tutorialspoint.com/selenium/practice/browser-windows.php';
    await page.goto(url);
    const [nPage] = await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('button', {name: 'New Window' , exact: true }).click()

]);
    
    await nPage.waitForLoadState();
    const title = await nPage.title();
    console.log(title);
    await expect(nPage.getByText('Sample Text')).toBeVisible()
  });