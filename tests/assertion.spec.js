import {test, expect} from '@playwright/test'
 
test ('Login assertion' ,async ({page}) => {
await page.goto ('https://www.saucedemo.com/')
console.log('Page Navigated')
await page.getByPlaceholder ('Username').fill ('standard_user')
console.log('Username Filled')
await page.getByPlaceholder ('Password').fill ('secret_sauce')
console.log('Password filled')
await page.getByRole ('button', {name:'Login'}).click()
console.log('Login Clicked')
await expect (page).toHaveURL(/inventory/)
// We can use /i for caps Alphabets changes
await page.pause()

});


test.only ('Page Title Assertion', async ({page}) => {
await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php')
await page.getByRole ('link' , {name:' Check Box' }).click()
await expect (page).toHaveTitle ('Selenium Practice - Check Box')
const titl = await page.title()
console.log(titl)
await page.pause()




});