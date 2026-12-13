import test from "@playwright/test";
import { HomePage } from "../Pages/HomePage";

test("Testing the Home page", async({page})=>
{
    await page.goto("https://demoblaze.com/")
    
const HpObj=new HomePage(page)

await HpObj.doClickHome()


    // await page.locator('//a[@class="nav-link"][text()="Home "]').click()
    // await page.locator('//a[@id="itemc"][text()="Laptops"]').click()
    // await page.locator('//a[@href="prod.html?idp_=1"]').nth(0).click()

    // await page.pause()

})