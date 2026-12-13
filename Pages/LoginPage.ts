//Create a function of each of the functionality like Login, sign up, forgot password etc
// every page has 4 things
//1. Class
//2. Variables
//3. Constructor: to intialize variables
//4. Functions to test the feature

import { Locator, Page } from "@playwright/test"

export class LoginPage
{
    page:Page;
    LoginLink:Locator;
    Username:Locator;
    Password:Locator;
    LoginButton:Locator

    constructor(page:Page){
        this.page=page;
        this.LoginLink=this.page.locator('//a[@id="login2"]')
        this.Username=this.page.locator('//input[@id="loginusername"]')
        this.Password=this.page.locator('//input[@id="loginpassword"]')
        this.LoginButton=this.page.locator('//button[text()="Log in"]')
        
    }
async doLogin(uName:string, pswd:string)
{

    await this.LoginLink.click()
    await this.Username.fill(uName)
    await this.Password.fill(pswd)
    await this.LoginButton.click()

    await this.page.pause()

}

}