import {test,expect} from '@playwright/test';

test ('type username',async({page})=>{
await page.goto ('https://www.saucedemo.com/')
    const user = page.locator('#user-name')
//console.log(user)
await user.fill('sauceuser') // Type in username textfield
page.pause( )   

});

test.only('Test CheckBox', async ({page}) =>{
const web = "https://www.tutorialspoint.com/selenium/practice/check-box.php"
await page.goto (web)
const checkbox = page.locator('#c_bs_2')
await checkbox.check()
await expect (checkbox).toBeChecked()
// await expect (checkbox).not.tobechecked()


});
