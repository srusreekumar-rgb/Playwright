import { Locator, Page } from "@playwright/test"

export class ShippingDetails
{
    page: Page
    fname:Locator
    lname:Locator
    pcode:Locator
    continue:Locator
   constructor(page:Page)
   {
      this.page=page 
      this.fname=page.locator("#first-name")
      this.lname=page.locator("#last-name")
      this.pcode=page.locator("#postal-code")
      this.continue=page.locator("#continue")
      
   }
   async enterDetails(firstname:string,lastname:string,pocode:string)
   {
    await this.fname.fill(firstname)
    await this.lname.fill(lastname)
    await this.pcode.fill(pocode)
   }
   async clickContinue()
   {
    await this.continue.click()
   }
}
//module.exports=ShippingDetails