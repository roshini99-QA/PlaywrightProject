import {test,expect} from '@playwright/test';

test ('test with tutorial text box',async ({page}) => {

  const website = "https://www.tutorialspoint.com/selenium/practice/text-box.php"
  await page.goto(website)
  await page.locator('#fullname').fill('Roshan')
  // await page.locator ('#email').fill('rosh@gmail.com')
  // await page.locator ('#address').fill('No 132 kalaigar street k.k nagar chennai - 600078')
  await page.locator('#password').fill('Rosh@123')
  await page.getByRole('button',{name: 'Submit'}).click()
  await page.pause()

});