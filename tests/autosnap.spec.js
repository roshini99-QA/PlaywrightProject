import {test, expect} from '@playwright/test';
 
test ('Test Automatic snapshot', async ({page}) => {
    await page.goto ('https://www.saucedemo.com/')
    const txtlogo = page.getByText ('Swag Labs')
    await expect (txtlogo).not.toBeVisible()    
    

});