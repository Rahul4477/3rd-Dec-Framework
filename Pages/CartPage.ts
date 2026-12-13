import { Locator, Page, expect } from "@playwright/test";

export class CartPage
{
    page:Page
    SamsungS6:Locator
    CartButton:Locator
    CartOption:Locator
    CartProduct:Locator

    constructor(pageToRecieve:Page)
    {

        this.page=pageToRecieve;
        this.SamsungS6= this.page.locator('//a[text()="Samsung galaxy s6"]')
        this.CartButton=this.page.locator('//a[text()="Add to cart"]')
        this.CartOption=this.page.locator('//a[text()="Cart"]')
        this.CartProduct=this.page.locator("//tbody[@id='tbodyid']")
    }


    async addToCart()
    {
        await this.SamsungS6.click()
        await this.CartButton.click()
        await this.CartOption.click()

await expect(this.CartProduct).toContainText("Samsung galaxy s6");
    
        await this.page.pause()
    }
}