import {test,expect} from '@playwright/test';

test ('viewport screenshot',async ({page},testInfo) => {
    await page.goto ('https://www.yahoo.com/')
    // await page.screenshot ({path:"yahoo.png"})
   // await page.screenshot ({path:"Yahoo1.png",fullPage:true})
// PATH: "FOLDER\\FILE.PNG"
 //   await page.screenshot ({path:"snapshot\\Yahoo2.png",fullPage:true})
   const src = await page.screenshot ({path:"snapshot\\reportimg.png"})
    await testInfo.attach('Yahoo Screen' ,{
    body: src,
    contentType : 'image/png'

})


});