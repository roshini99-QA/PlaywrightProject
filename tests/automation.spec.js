import {test, expect} from '@playwright/test'
 
test('Automation Course', async ({page}) => {
await page.goto('https://practicetestautomation.com/practice-test-table/')
const tableText = await page.getByText('Test Table').textContent()
console.log(tableText)

// Language filter selection
const pythonCheckbox = page.getByLabel('Python')
await pythonCheckbox.check()
await expect(pythonCheckbox).toBeChecked()
console.log('Python filter selected successfully')

// Uncheck the Intermediate filter
const  IntermediateCheckbox = page.getByLabel('Intermediate')
await  IntermediateCheckbox.uncheck()
await expect(IntermediateCheckbox).not.toBeChecked()
console.log('Intermediate filter unselected successfully')

// min enrollment
  const minEnrollmentDropdown = page.getByRole('listbox', { name: 'Minimum enrollments'})
  await minEnrollmentDropdown.click()
  await page.getByRole('option', { name: '10,000+' }).click()
  console.log('Minimum enrollment selected successfully')

    

// sort by level
const sortDropdown = page.getByLabel('Sort by:')
await sortDropdown.selectOption({ label: 'Level' })
// I taken option value
await expect(sortDropdown).toHaveValue('col_level')
console.log('Level sorting selected successfully')

});