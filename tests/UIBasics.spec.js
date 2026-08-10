const {test,expect} = require("@playwright/test"); //Imports the Playwright Test framework.
//test.describe.configure({mode:'parallel'})
test.describe.configure({mode:'serial'})
test("First playwright Test",async function() //Creates an empty test. It won't perform any actions but will pass successfully.
     {
    
})
test("Browser Context Playwright Test",async({browser})=>
{
    const context=await browser.newContext(); //creates a new browser context (similar to a fresh browser profile).
    const page=await context.newPage(); //opens a new tab.
    await page.goto("https://www.google.com")
    console.log(await page.title()); //prints the title in the terminal.

    await page.goto("https://www.saucedemo.com");
    await page.locator("#user-name").fill("standarduser");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();

    console.log(await page.locator(".error-message-container.error").textContent());
    await expect(page.locator(".error-message-container.error")).toHaveText("Epic sadface: Username and password do not match any user in this service");
    await  expect(page.locator(".error-message-container.error")).toContainText("Epic sadface");
    await page.locator("#user-name").fill("")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#login-button").click();
    const cardtitle=await page.locator(".inventory_item_name")
    console.log(await cardtitle.first().textContent())//Get the first element's text
    console.log(await cardtitle.nth(1).textContent())//Get the second element's text
    const alltitle=await cardtitle.allTextContents()//get all elements text
    console.log(alltitle)
    await page.pause();
})

test("Page context Playwright test", async({page})=>
{
    await page.goto("https://www.google.com");
    console.log(await page.title()) ;
    await expect(page).toHaveTitle("Google");
})

test("UI Controls",async({page})=>
{

await page.goto("https://selenium.qabible.in/index.php")
await page.locator(".nav-link").nth(1).click()
await page.locator(".list-group-item").nth(1).click()
await page.locator("#gridCheck").check()
await expect(page.locator("#gridCheck")).toBeChecked()
expect(await page.locator("#gridCheck").isChecked()).toBeTruthy()
await expect(page.locator("#message-one")).toHaveText('Success - Check box is checked')
await page.locator(".list-group-item").nth(2).click()
await page.locator("#inlineRadio1").check()
await page.locator("#inlineRadio24").check()
await expect(page.locator("#inlineRadio24")).toBeChecked()
expect(await page.locator("#inlineRadio24").isChecked()).toBeTruthy()
await page.locator("//a[normalize-space()='Select Input']").click()
await page.locator("#single-input-field").selectOption("Red")
await expect(page.locator("#single-input-field")).toHaveValue("Red")
await expect(page.locator('#message-one')).toHaveText("Selected Color : Red")
await page.locator("//a[normalize-space()='Form Submit']").click()
await page.locator("#validationCustom01").fill("Sruthi")
await page.locator("#validationCustom02").fill("Sreekumar")
await page.locator("#validationCustomUsername").fill("srusree")
await page.locator("#validationCustom03").fill("Ernakulam")
await page.locator("#validationCustom04").fill("Kerala")
await page.locator("#validationCustom05").fill("682024")
await page.locator("#invalidCheck").check()
await page.locator(".btn.btn-primary").click()
await expect(page.locator("#message-one")).toHaveText("Form has been submitted successfully!")
await page.locator(".list-group-item").nth(0).click()
await page.locator("#single-input-field").fill("Hello World")
await page.locator("#button-one").click()
//await page.locator("//button[@id='button-one']").click()// to write xpath for button with id
//await page.locator("//button[@class='btn.btn-primary']").click()// to write xpath for button with class
//await page.locator("//button[text()='Show Message']").click()//to write xpath for button with text
await expect(page.locator("#message-one")).toHaveText("Your Message : Hello World")
await page.pause()
})

test('Child window and new tab', async({browser})=>
{
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://www.google.com")
    const [childpage]=await Promise.all([
        context.waitForEvent('page'),
        page.evaluate(()=>window.open("https://www.saucedemo.com"))

    ])
    const newTab=await context.newPage()
    await newTab.goto("https://www.github.com")
    console.log("Child window and new tab opened successfully!!")
    await page.pause()
})
test('Special locators', async({page})=>
{
       await page.goto("https://selenium.qabible.in/check-box-demo.php")
       //await page.locator(".nav-link").nth(1).click()
       await page.getByRole("link",{name:'Input Form'}).click()

       //await page.locator(".list-group-item").nth(1).click()
       await page.getByRole("link",{name:'Checkbox Demo'}).click()
       await page.getByLabel("Click on this check box").check()
       //await page.locator(".list-group-item").nth(2).click()
       await page.getByRole("link",{name:'Radio Buttons Demo'}).click()
       await page.getByLabel("45 to 60").check()
       //await page.locator("//a[normalize-space()='Select Input']").click()
       await page.getByRole("link",{name:'Select Input'}).click()

       await page.getByLabel("Select Color").selectOption("Red")
       //await page.locator("//a[normalize-space()='Form Submit']").click()
       await page.getByRole("link",{name:'Form Submit',exact:true}).click()
       await page.getByPlaceholder("First name").fill("Sruthi")
       await page.getByPlaceholder("Last name").fill("Sreekumar")
       await page.getByPlaceholder("Username").fill("ssruthi")
       await page.getByPlaceholder("City").fill("Ernakulam")
       await page.getByPlaceholder("State").fill("Kerala")
       await page.getByPlaceholder("Zip").fill("682024")
       await page.getByLabel("Agree to terms and conditions").check()
       await page.getByRole("Button",{name:'Submit form'}).click()
       await page.getByRole("link",{name:'Simple Form Demo'}).click()
       await page.getByPlaceholder("Message").fill("Hello World!")
       await page.getByRole("button",{name:'Show Message'}).click()
       await expect(page.getByText("Your Message : Hello World!")).toBeVisible()
       await page.pause()
})
const date=12
const month=11
test('Calendar Validation', async({page})=>
{
    await page.goto("https://selenium.qabible.in/index.php")
    await page.getByRole("link",{name:'Date Pickers'}).click()
    await page.getByRole("link",{name:'Bootstrap Date Picker'}).click()
    await page.locator("#single-input-field").click()
    await page.locator(".datepicker-days th.datepicker-switch").click()
    await page.locator(".datepicker-months th.datepicker-switch").click()
    const targetyear=1997
    while(true)
    {
        const currentdecade=await page.locator(".datepicker-years th.datepicker-switch").textContent()
        const startdecade=parseInt(currentdecade.split("-")[0])
        if(targetyear>=startdecade && targetyear<=startdecade+9)
            {
                break;
            }
            await page.locator(".datepicker-years th.prev").click()

    }
    await page.getByText(targetyear.toString(),{exact:true}).click()
    await page.locator(".month").nth(month-1).click()
    await page.getByText(date.toString(),{exact:true}).click()
    await page.pause()
})



