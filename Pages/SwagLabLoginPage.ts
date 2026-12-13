import { Locator, Page } from "@playwright/test"

export class SwagLabLogin
{

page:Page
uName:Locator;
pswd:Locator;
LgnButton:Locator;


constructor(page:Page)
{

    this.page=page;
    this.uName=this.page.locator('//input[@id="user-name"]')
    this.pswd=this.page.locator('//input[@id="password"]')
    this.LgnButton=this.page.locator('//input[@id="login-button"]')
}


    async doSwagLogin(username:string, password1:string)
    {

    await this.uName.fill(username)
    await this.pswd.fill(password1)
    await this.LgnButton.click()
    
    }
}