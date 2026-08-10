const { test,expect } = require("@playwright/test");
test('@web Special locators', async({page})=>
{
       await page.goto("https://www.saucedemo.com/")
       await page.getByPlaceholder("Username").fill("standard_user")
       await page.getByPlaceholder("Password").fill("secret_sauce")
       await page.getByRole("button",{name:'Login'}).click()
       await page.locator(".inventory_item").filter({ hasText: "Sauce Labs Backpack" }).getByRole("button", { name: "Add to cart" }).click();
       await page.locator(".shopping_cart_link").click()
       await page.getByRole("button",{name:'Checkout'}).click()
       await page.getByPlaceholder("First Name").fill("Sruthi")
       await page.getByPlaceholder("Last Name").fill("Sreekumar")
       await page.getByPlaceholder("Zip/Postal Code").fill("682024")
       await page.getByRole("button",{name:'Continue'}).click()
       await page.getByRole("button",{name:'Finish'}).click()
       await expect(page.getByRole("heading", { name: "Thank you for your order!" })).toBeVisible();
       await page.getByRole("button",{name:'Back Home'}).click()
       await page.pause()
})