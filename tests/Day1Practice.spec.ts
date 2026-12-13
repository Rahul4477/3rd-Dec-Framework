import test from "@playwright/test";
import { Day1Practice } from "../Pages/Day1PracticePage";

test("Practice the framework", async ({page})=>
{
    
    await page.goto("https://www.flipkart.com/")

    const flipObj=new Day1Practice(page)

     await flipObj.doiphoneCheck()

    // await page.waitForLoadState()
    // // await page.locator('//span[@role="button"][text()="✕"]').click()
    // await page.locator('//img[@src="https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/mobiles.svg"]').click()
    // await page.locator('//img[@src="https://rukminim2.flixcart.com/fk-p-flap/196/196/image/99c351f05784386c.jpg?q=90"]').click()

    // await page.pause()

})