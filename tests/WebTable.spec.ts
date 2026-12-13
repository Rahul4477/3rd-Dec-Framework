import test from "@playwright/test";

test("Check Webtable", async ({page})=>
{
    
    await page.goto("https://mail.rediff.com/cgi-bin/login.cgi")
    await page.locator('//button[@class="dropbtn other-link"]').nth(2).hover()
    await page.locator('//a[text()="Gainers"]').nth(0).click()
    await page.locator('//a[@href="//money.rediff.com/gainers/bse/weekly/groupall"]').click()
    const cmpnyName1=await page.locator('//table[@class="dataTable"]/tbody/tr[1]/td[1]').all()
    const prevCloseAmt=await page.locator('//table[@class="dataTable"]/tbody/tr[1]/td[3]').all()

    for (let i=0; i<cmpnyName1.length; i++ )
    {
if (await cmpnyName1[i].textContent()==="Elango Industries")
{
    console.log(await prevCloseAmt[i].textContent());
    break;
    
}
    }

    await page.pause()
})