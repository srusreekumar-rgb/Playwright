const { test,expect } = require("@playwright/test");
test('Pop Up Validations', async({page})=>
{
    await page.goto("https://www.saucedemo.com/")
    await expect(page.locator(".error-message-container.error")).toBeHidden()
    await page.locator("#login-button").click()
    await expect(page.locator(".error-message-container.error")).toBeVisible()
    await page.goto("https://selenium.qabible.in/index.php")
    await page.getByRole("link",{name:'Alerts and Modals'}).click()
    await page.getByRole("link",{name:'Javascript Alert'}).click()
    page.on('dialog',async dialog=>{
    await page.waitForTimeout(3000)
    await dialog.accept() //clicking ok button
    //await dialog.dismiss() //clicking cancel button
    })
    await page.locator(".btn.btn-warning").click()
    await expect(page.locator("#confirm-demo")).toHaveText("You pressed OK!")
    await page.getByRole("link",{name:'Others'}).hover()
    await page.goto("https://demoqa.com/frames")
    const framepage=page.frameLocator("#frame1")
    console.log(await framepage.locator("#sampleHeading").textContent())
    await expect(framepage.locator("#sampleHeading")).toHaveText("This is a sample page")
    await page.pause()
})
test('Visual Comparison', async({page})=>
{
   await page.goto("https://www.saucedemo.com/")
   expect(await page.screenshot()).toMatchSnapshot('saucedemo.png')
   await page.getByPlaceholder("Username").fill("standard_user")
   await page.getByPlaceholder("Password").fill("secret_sauce")
   await page.getByRole("button",{name:'Login'}).click()
   expect(await page.screenshot()).toMatchSnapshot('productdetails.png')
})
test('Screenshot', async({page})=>
{
   await page.goto("https://www.saucedemo.com/")
   await expect(page.locator(".error-message-container.error")).toBeHidden()
   await page.locator("#login-button").click()
   await expect(page.locator(".error-message-container.error")).toBeVisible()
   await page.locator(".error-message-container.error").screenshot({path:'error.png'})//screenshot of only the error message
   await page.screenshot({path:'error1.png'})//whole page screenshot
   await page.pause()
})
  