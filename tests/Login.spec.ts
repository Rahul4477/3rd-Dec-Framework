import test, { expect } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import data from "../TestData/UserCredentials.json"
import { CartPage } from "../Pages/CartPage";

test.beforeEach("pre-condition to open URL", async ({page})=>
{
console.log("this is beforeEach hook");

    await page.goto("https://demoblaze.com/")

})

test.afterEach("tear down:", async ({page}, testInfo)=>
{
    console.log("afterEach hook");

    if(testInfo.status==="failed")
    {
        await page.screenshot(
            {
                path: `Screenshot/${testInfo.title}.png`, fullPage:true
            }
        )
    }
    
})

test("Login Test Case", async ({page})=>
{
    //Login by clicking on link
    // await page.goto("https://demoblaze.com/")

    // we need to send page from our TC to LoginPage

const LpObj=new LoginPage(page)

for (let i of data.users )
{
await LpObj.doLogin(i.username, i.password)
//assertion to check whether logout is done or not

await expect(page.locator('//a[@id="logout2"]')).toHaveText("Log out")

await page.locator('//a[@id="logout2"]').click()

}

    // await page.locator('//a[@id="login2"]').click()
    // await page.locator('//input[@id="loginusername"]').fill("bipin1234")
    // await page.locator('//input[@id="loginpassword"]').fill("Password_1234")
    // await page.locator('//button[text()="Log in"]').click()

    // await page.pause()
})


test("Add product to Cart", async ({page})=>
{

    const LpObj=new LoginPage(page)
    LpObj.doLogin(data.users[0].username, data.users[0].password)


page.on('dialog', async (doThis)=>
{
    console.log(await doThis.message);
    await doThis.accept()
    
})

    const CartObj=new CartPage(page)
   await CartObj.addToCart()



})
