import { Locator, Page } from "@playwright/test"

export class Day1Practice
{

page:Page
CloseButton:Locator
MobileButton:Locator
// iPhoneButton:Locator

constructor(page:Page)
{
    this.page=page
    this.CloseButton=this.page.locator('//span[@role="button"][text()="✕"]')
    this.MobileButton=this.page.locator('//img[@src="https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/mobiles.svg"]')
    // this.iPhoneButton=this.page.locator('//img[@src="https://rukminim2.flixcart.com/fk-p-flap/196/196/image/99c351f05784386c.jpg?q=90"]')
}

   async doiphoneCheck()
    {

    await this.CloseButton.click()
    await this.MobileButton.click()
    // await this.iPhoneButton.click()

    await this.page.pause()
    }
}