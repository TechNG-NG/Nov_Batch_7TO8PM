import { test as base, APIRequestContext, expect} from '@playwright/test'

type MyFixture = {
    apiClient : APIRequestContext;
}

export const test = base.extend<MyFixture>({
    apiClient: async({playwright}, use)=>{
        const context = await playwright.request.newContext({ baseURL: 'https://rahulshettyacademy.com'})
        await use(context)

        await context.dispose()
    }
})

export { expect }