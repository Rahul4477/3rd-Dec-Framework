import test, { expect } from "@playwright/test";
import { SwagLabLogin } from "../Pages/SwagLabLoginPage";

import data from "../TestData/SwagUserCred.json"

test.beforeEach("Precondition", async ({page})=>
{
    console.log("pre-condition before login");

 await page.goto("https://www.saucedemo.com/?utm_source=chatgpt.com")
    
})
test("Login to Swag Labs", async ({page})=>
{
    // await page.goto("https://www.saucedemo.com/?utm_source=chatgpt.com")

      const SwagLog=new SwagLabLogin(page)

for (let i of data.users)
{
await SwagLog.doSwagLogin(i.username, i.password)

 // Verify successful login
        await expect(page.locator(".inventory_list")).toBeVisible();

        // Open hamburger menu
        await page.locator('//button[@id="react-burger-menu-btn"]').click();

        // Verify Logout link
        await expect(page.locator("#logout_sidebar_link")).toBeVisible();

        // Logout
        await page.locator("#logout_sidebar_link").click();

        // Verify user is redirected to login page
        await expect(page.locator("#login-button")).toBeVisible();

}
    // await page.locator('//input[@id="user-name"]').fill("standard_user")
    // await page.locator('//input[@id="password"]').fill("secret_sauce")
    // await page.locator('//input[@id="login-button"]').click()

    // await page.pause()

})

test.afterEach("tear down", async ({page})=>
{
    console.log("This is finishing of single TC");
    
})