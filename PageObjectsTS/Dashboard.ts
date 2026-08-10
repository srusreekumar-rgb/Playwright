import { Locator, Page } from "@playwright/test"

export class Dashboard
{
         page:Page
        item:Locator
        product:Locator
        cart:Locator
  constructor(page:Page)
   {
      this.page=page 
      this.item=page.locator('.inventory_item_name')
      this.product=page.locator(".inventory_item")
      this.cart=page.locator("#shopping_cart_container")
      
   }
   async selectproduct(productname:string)
   {
    await this.page.waitForLoadState('networkidle')
    //await this.item.first().waitfor()
  //Finds all elements with the class inventory_item_name,Selects the first matching element and Waits until that first element exists and is visible (by default) before continuing.
    const titles=await this.item.allTextContents()
    console.log(titles)
    //const productname='Sauce Labs Backpack'
    const count=await this.product.count()
    console.log(count)
    for(let i=0;i<count;i++)
  {
    if(await this.product.nth(i).locator(".inventory_item_name").textContent()===productname)
    {
      await this.product.nth(i).locator("text=Add to cart").click()
      break
    }
}

   }
   async movetocart()
   {
     await this.cart.click()
   }
}
//module.exports=Dashboard