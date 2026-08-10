import { Locator, Page } from "@playwright/test"

export class Summary
{
   page:Page
   summary:Locator
   subtotal:Locator
   finish:Locator
   constructor(page:Page)
   {
      this.page=page 
      this.summary=page.locator(".summary_info")
      this.subtotal=page.locator(".summary_subtotal_label")
      this.finish=page.locator("#finish")
      
   }
   async validateSummary()
   {
        await this.summary.waitFor()
        console.log(await this.subtotal.textContent())
   }
   async clickFinsh()
   {
    await this.finish.click()
    
   }
}
//module.exports=Summary