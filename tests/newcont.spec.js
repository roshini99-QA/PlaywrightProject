import {test, chromium} from '@playwright/test';

test('@context Test browser context', async () => {
   const browser = await chromium.launch() // open chrome browser
   const context = await browser.newContext() // create new session
   context.addCookies  ([ 
    {
        name: 'session_id',
        value: '123456',
        url: 'https://www.saucedemo.com',

    }]);
   const page = await context.newPage() // create new page
   await page.goto('https://www.saucedemo.com')
   const cookies = await context.cookies();
   console.log(cookies)
   await browser.close()
  



});