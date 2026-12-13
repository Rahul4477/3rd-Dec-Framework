import test, { expect } from "@playwright/test";
import { DropDown } from "../Pages/DropDownPage";

test("Testing Drag&Drop using Framework design", async ({page})=>
{
    await page.goto("https://jqueryui.com/resources/demos/droppable/default.html")
   
const DrDwnObj=new DropDown(page)

await DrDwnObj.doDropDownOperation()

//     const draggablw=await page.locator('//div[@id="draggable"]')
//     const droppable= await page.locator('//div[@id="droppable"]')

//     await draggablw.dragTo(droppable)
//     await page.pause()

})