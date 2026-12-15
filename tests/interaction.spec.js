import {test,expect} from '@playwright/test';

//Interation - fill,click,doubleclick,hover,rightclick,dragdrop

test ('Double click action', async ({page}) => {
   await page.goto ('https://demoqa.com/buttons')
   await page.getByRole('button',{name:'Double Click Me'}).dblclick()
   console.log('Double Click Performed')
   const msg = page.locator ('#doubleClickMessage')
   const msgTxt = await msg.isVisible()
   console.log(msgTxt)


});

test('Right click Action', async ({page}) => {
 await page.goto('https://demoqa.com/buttons')
 await page.getByRole ('button',{name:'Right Click Me'}).click({button:'right'})
 console.log('Right click performed') 
const msgTXT =  await page.locator ('#rightClickMessage').isVisible()
console.log(msgTXT)

});

test ('Mouse Hover Action', async({page}) => {
    await page.goto('https://practice-automation.com/hover/')
    const elem = page.locator('#mouse_over')
    await elem.hover()
    const msg = await elem.textContent()
    console.log(msg)

});


test ('File Upload Action',async({page}) => {
    const web = 'https://www.tutorialspoint.com/selenium/practice/upload-download.php'
   await page.goto(web)
   await page.locator ('#uploadFile').setInputFiles('C:\\Users\\Benny\\Downloads\\Roshini_Vijayakumar_Corporate_Resume_Updated.pdf')
   await page.pause()


});


