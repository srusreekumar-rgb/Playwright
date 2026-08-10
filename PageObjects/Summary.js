class Summary
{
constructor(page)
   {
      this.page=page 
      this.summary=page.locator(".summary_info")
      this.subtotal=page.locator(".summary_subtotal_label")
      this.finsh=page.locator("#finish")
      
   }
   async validateSummary()
   {
        await this.summary.waitFor()
        console.log(await this.subtotal.textContent())
   }
   async clickFinsh()
   {
    await this.finsh.click()
    
   }
}
module.exports=Summary