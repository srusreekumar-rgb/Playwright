import {test,expect} from "@playwright/test";
import Login from "../PageObjects/Login";
import Dashboard from "../PageObjects/Dashboard";
import Cart from "../PageObjects/Cart";
import ShippingDetails from "../PageObjects/ShippingDetails";
import Summary from "../PageObjects/Summary";
import POManager from "../PageObjects/POManager";
import { customtest } from "../util/testbase";
const testdata=JSON.parse(JSON.stringify(require('../util/placeOrderTestdata.json')))


test("Automation of Shopping cart app using page object model",async({page})=>
{
    let pomanager=new POManager(page)
    //let login=new Login(page)
    let login=pomanager.getlogin()

await login.goto()
await login.validLogin(testdata.username,testdata.password)

let dashboard=pomanager.getdashboard()
//let dashboard=new Dashboard(page)
await dashboard.selectproduct(testdata.product)
await dashboard.movetocart()
let cart=pomanager.getCart()
//let cart=new Cart(page)
await cart.validateitem()
await cart.clickcheckout()
let details=pomanager.getshippingdetails()
//let details=new ShippingDetails(page)
await details.enterDetails("Sruthi","Sreekumar","682024")
await details.clickContinue()
let summary=pomanager.getsummary()
//let summary=new Summary(page) 
await summary.validateSummary()
await summary.clickFinsh()
await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!")
await page.pause()
})
customtest("Customized test case",async({page,testdatafororder})=>
{
     let pomanager=new POManager(page)
     let login=pomanager.getlogin()
     await login.goto()
     await login.validLogin(testdatafororder.username,testdatafororder.password)
     let dashboard=pomanager.getdashboard()
     await dashboard.selectproduct(testdatafororder.product)
     await dashboard.movetocart()
     let cart=pomanager.getCart()
     await cart.validateitem()
     await cart.clickcheckout()

})


