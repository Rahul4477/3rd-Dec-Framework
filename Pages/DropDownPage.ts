import { Locator, Page } from "@playwright/test"

export class DropDown
{
page:Page
DragElement:Locator
DropElement:Locator

constructor(page:Page)
{
this.page=page
this.DragElement=this.page.locator('//div[@id="draggable"]')
this.DropElement= this.page.locator('//div[@id="droppable"]')
}

async doDropDownOperation()
{

     const draggablw=await this.DragElement
    const droppable= await this.DropElement

    await draggablw.dragTo(droppable)
    await this.page.pause()
}
}

