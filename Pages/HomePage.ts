import { Locator, Page } from "@playwright/test";

export class HomePage
{
page:Page
HomeLink:Locator
PhonesOption:Locator
SamsungPhone:Locator
constructor(page:Page)
{
    this.page=page
    this.HomeLink=this.page.locator('//a[@class="nav-link"][text()="Home "]')
    this.PhonesOption=this.page.locator('//a[@id="itemc"][text()="Laptops"]')
    this.SamsungPhone=this.page.locator('//a[@href="prod.html?idp_=1"]').nth(0)

}
   async doClickHome()
    {
    await this.HomeLink.click()
    await this.PhonesOption.click()
    await this.SamsungPhone.click()
    await this.page.pause()

    }

}