import { Page } from '@playwright/test'

export class ProductPage{

    page: Page;
    cart : string = "//button[text()='ADD TO CART']"

    constructor(page : Page){
        this.page = page;
    }

    async launch(){
        await this.page.goto('https://rahulshettyacademy.com/seleniumPractise/#/')
    }

    async productSearch(productName: string){
        let input = await this.page.getByPlaceholder("Search for Vegetables and Fruits")
        await input.fill(productName)
        await input.press('Enter');
    }

    async selectAllSerchedProduct(){
        // const cart = "//button[text()='ADD TO CART']"
         await this.page.waitForSelector(this.cart)

        let cartBtns = await this.page.locator(this.cart)

        await cartBtns.first().waitFor({state: 'visible'})
        console.log(await cartBtns)
        let count = await cartBtns.count();

        for(let i=0; i<=count; i++){
            await cartBtns.nth(i).click()
        }

        return 'All searched product are selected'
    }
}