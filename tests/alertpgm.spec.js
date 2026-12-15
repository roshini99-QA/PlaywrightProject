import {test, expect} from '@playwright/test';

test ('@alert Simple Alert Handle',async ({page}) => {
    await page.goto('https://demoqa.com/alerts');
    page.once('dialog', async (dialog) => {
        console.log('Alert message'+dialog.message());
        console.log('Alert type'+dialog.type()); // simple alert
        await dialog.accept();

    });

    await page.locator('#alertButton').click();
    
});


test ('@confirm Confirm Alert Handle',async ({page}) => {
  await page.goto('https://demoqa.com/alerts');
    
  page.once('dialog', async (dialog) => {
    console.log('Alert message'+dialog.message());
    console.log('Alert type:'+dialog.type()); // confirm alert
    await dialog.dismiss();
  await expect(page.getByText('Cancel')).toBeVisible();


  });

  await page.locator('#confirmButton').click();

});


 test ('@prompt Prompt Alert Handle',async ({page}) => {
  await page.goto('https://demoqa.com/alerts');

    page.once('dialog', async (dialog) => {
        console.log('Alert message'+dialog.message());
        console.log('Alert type:'+dialog.type()); // prompt alert
        await dialog.accept('Hello');   
        await expect(page.getByText('Hello')).toBeVisible();

    });

    await page.locator('#promtButton').click();

 });
 

 