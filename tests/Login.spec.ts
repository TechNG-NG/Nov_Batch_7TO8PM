import {  expect } from '@playwright/test'
import {test } from '../fixture/login.ts'

test.describe('Login testcase', async()=>{

    test('Verify user can login with valid credentials', async({page})=>{
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

        await page.fill('#username', 'rahulshettyacademy');
        await page.fill('#password', 'Learning@830$3mK2');
        await page.click('#signInBtn')

        //await page.waitForLoadState('load');
        await page.waitForURL('https://rahulshettyacademy.com/angularpractice/shop')

        expect(await page.title()).toBe('ProtoCommerce')
    })

    test('Verify user can login and search product', async({page})=>{
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

        await page.fill('#username', 'rahulshettyacademy');
        await page.fill('#password', 'Learning@830$3mK2');
        await page.click('#signInBtn')
        await page.waitForURL('https://rahulshettyacademy.com/angularpractice/shop')

        await page.locator("//button[text()='Add ']").nth(0).click()

        expect(await page.title()).toBe('ProtoCommerce')
    })

    test('Verify user can login and search second product', async({page})=>{
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

        await page.fill('#username', 'rahulshettyacademy');
        await page.fill('#password', 'Learning@830$3mK2');
        await page.click('#signInBtn')
        await page.waitForURL('https://rahulshettyacademy.com/angularpractice/shop')

        await page.locator("//button[text()='Add ']").nth(1).click()

        expect(await page.title()).toBe('ProtoCommerce')
    })

    test('App launch', async({login})=>{

        await login.waitForURL('https://rahulshettyacademy.com/angularpractice/shop')

        expect(await login.title()).toBe('ProtoCommerce')

    })

    
    test('Verify user can login with invalid credentials', async({launchApp})=>{

        await launchApp.fill('#username', 'invalid')
        await launchApp.fill('#password', 'invalid')
        await launchApp.click('#signInBtn')

        await launchApp.locator("//strong")

        expect(await launchApp.locator("//strong").textContent()).toBe('Incorrect')

    })

    test('Verify user can login with empty credentials', async({launchApp})=>{

        await launchApp.fill('#username', 'invalid')
        await launchApp.fill('#password', '')
        await launchApp.click('#signInBtn')

        await launchApp.locator("//strong")

        expect(await launchApp.locator("//strong").textContent()).toBe('Empty')

    })

    test('Verify user can login with terms', async({loginWithTermsCond})=>{

        await loginWithTermsCond.waitForURL('https://rahulshettyacademy.com/angularpractice/shop')

        expect(await loginWithTermsCond.title()).toBe('ProtoCommerce')

    })
})