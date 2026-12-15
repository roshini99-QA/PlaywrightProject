import {test, expect} from '@playwright/test';

test('@simplealert Simple Alert Handle', async ({page}) => {
    await page.goto('https://www.tutorialspoint.com/selenium/practice/alerts.php');
    page.once('dialog', async (dialog) => {
        console.log('Alert message: ' + dialog.message());
        console.log('Alert type: ' + dialog.type()); // simple alert
        await dialog.accept();
    });

  await page.locator('[onclick="showAlert()"]').click();


});


test('@confirmalert Confirm Alert Handle', async ({page}) => {
    await page.goto('https://www.tutorialspoint.com/selenium/practice/alerts.php');
    page.once('dialog', async (dialog) => {
        console.log('Alert message: ' + dialog.message());
        console.log('Alert type: ' + dialog.type()); // confirm alert
        await dialog.accept();
    });

    await page.locator('[onclick="myDesk()"]').click();

});


test('@promptalert Prompt Alert Handle', async ({page}) => {
    await page.goto('https://www.tutorialspoint.com/selenium/practice/alerts.php'); 
    page.once('dialog', async (dialog) => {
        console.log('Alert message: ' + dialog.message());
        console.log('Alert type: ' + dialog.type()); // prompt alert
        await dialog.dismiss();
    });
    await page.locator('[onclick="myPromp()"]').click();

});