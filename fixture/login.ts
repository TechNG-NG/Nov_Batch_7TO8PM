import { test as base, Page} from '@playwright/test'

type MyFixture = {
    launchApp : Page;
    login: Page;
    loginWithTermsCond: Page
}


export const test = base.extend<MyFixture>({
    launchApp: async({page}, use)=>{
        await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
        await use(page)
    },

    login: async({page}, use)=>{
        await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
        await page.fill('#username', 'rahulshettyacademy');
        await page.fill('#password', 'Learning@830$3mK2');
        await page.click('#signInBtn')
        await use(page)
    },

    loginWithTermsCond: async({page}, use)=>{
        await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
        await page.fill('#username', 'rahulshettyacademy');
        await page.fill('#password', 'Learning@830$3mK2');
        await page.click('#signInBtn')

        await page.click('#terms')
        await use(page)
    },
})


// const test = base.extend<MyFixture>({
//     page: async({page}, use)=>{
//         await page.goto('')
//         await use(page)
//     },
// })


