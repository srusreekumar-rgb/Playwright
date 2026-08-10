class ShippingDetails
{
constructor(page)
   {
      this.page=page 
      this.fname=page.locator("#first-name")
      this.lname=page.locator("#last-name")
      this.pcode=page.locator("#postal-code")
      this.continue=page.locator("#continue")
      
   }
   async enterDetails(firstname,lastname,pocode)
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
module.exports=ShippingDetails