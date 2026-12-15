import {test,expect} from '@playwright/test';

test ('test with valid credentials',async ({page})=> {
    const url = "https://www.saucedemo.com/"
    page.goto(url)
    const userfield = page.getByPlaceholder ('Username')
    const passfield = page.getByPlaceholder ('Password')
    const loginButton = page.getByRole ('button', {name:'Login'})
    await page.pause()
    await userfield.fill('standard_user')
    await passfield.fill('secret_sauce')
    await loginButton.click()
    await page.pause()
});

test('Test check and uncheck option',async({page})=>{ 
    const website = "https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php"
    await page.goto (website)
    await page.locator('#state').selectOption('NCR')
    await page.pause()

});

// lable[text()= 'Male']
test.only ('Test radio button',async({page}) =>{
const website = "https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php"
await page.goto(website)
await page.locator("#gender").click()
await page.pause()


});

