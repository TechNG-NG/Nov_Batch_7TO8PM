import { test, expect } from '@playwright/test'
import { ProductPage } from '../pages/productpage.ts'

test.describe('poduct page testcase', async()=>{

    test('Verify searched products are listed', async({page})=>{

        let prodPage = new ProductPage(page)

        await prodPage.launch()

        await prodPage.productSearch("ca")

        console.log(await prodPage.selectAllSerchedProduct())

    })

    test('Verify searched products si are listed', async({page})=>{

        let prodPage = new ProductPage(page)

        await prodPage.launch()

        await prodPage.productSearch("si")

        await prodPage.selectAllSerchedProduct()

    })

    test('Verify searched products invalid are listed', async({page})=>{

        let prodPage = new ProductPage(page)

        await prodPage.launch()

        await prodPage.productSearch("abc")

    })
})