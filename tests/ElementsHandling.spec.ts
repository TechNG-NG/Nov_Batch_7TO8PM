import { test, expect, Browser, BrowserContext, Page } from '@playwright/test'
import { chromium } from '@playwright/test'


test.describe.serial('Element handling', ()=>{
    let browser : Browser;
    let context : BrowserContext;
    let page : Page;

    test.beforeAll("Before all", async()=>{
        console.log('Execute Before all test')
    })

    test.beforeEach('Launching the url', async()=>{
        browser = await chromium.launch();  // launch the chromium
        context = await browser.newContext()  // open first window
        page = await context.newPage()  // open new tab

        await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    })

    test("Handling radio buttons", async()=>{

        expect(await page.url()).toBe('https://rahulshettyacademy.com/AutomationPractice/')

        let radioButton = await page.locator('//input[@value="radio1"]');  // locate using Xpath
        
        expect(await radioButton).toBeVisible()  // check the visibility of the button
        await radioButton.click();
        expect(await radioButton).toBeChecked() // Check the button is selected

        console.log(await page.url())

        let radioButton2 = await page.locator('input[value="radio2"]');
        expect(await radioButton2).toBeChecked()
        await page.locator('input[value="radio2"]').click(); // // locate using CSS Selector
        await page.click('input[value="radio3"]')

        await page.locator('input[class="radioButton"]').nth(1).click()

        //await page2.locate('xyz').click()
    })

    test("Handling checkboxes", async({page})=>{

    await page.locator('#checkBoxOption1').click()  // locate using ID

    await page.click('#checkBoxOption2')  // locate using ID
    })

    test("Handling input field", async({page})=>{

    await page.getByPlaceholder('Type to Select Countries').fill('india')  // locate using placeholder and fill

    await page.getByRole('textbox', {name:'Enter Your Name'}).fill('TechNG') // locate using getByRole and fill
    
    //await page.getByText('Open Window').click()

    await page.locator('//button[text()="Open Window"]').click()
    })

    test.afterEach('Closing the broser', async({page})=>{
        await page.close()
        console.log('Execute after every test')
    })

    test.beforeAll("After all", ()=>{
        console.log('Execute after all test')
    })

})

test.describe('Dropdown handling', async()=>{

    test.beforeEach('Launching the url', async({page})=>{

        await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    })

    test('Assertion in playwright', async({page})=>{
        await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

        let checkbox = await page.locator('#checkBoxOption1');  // locate using Xpath
        expect(checkbox).not.toBeChecked();
        await checkbox.check()
        await checkbox.check();
        expect(checkbox).toBeChecked()
        await checkbox.uncheck();
        expect(checkbox).not.toBeChecked();

        expect(await page.title()).toBe('Practice Page')

        expect(await page.locator('#openwindow')).toHaveText('Open Window')


    })

    test('Static dropdown handling', async({page})=>{

        let dropdown = await page.locator('#dropdown-class-example');

        expect(await dropdown).toBeVisible();

        await dropdown.selectOption({value:'option1'})
        await dropdown.selectOption({label:'Select'})
        await dropdown.selectOption({index: 3})

        expect(await dropdown).toHaveValue('option3')
    })

    test('Dynamic dropdown handling', async({page})=>{
        let input = 'am'
        let select = 'Guam'
        let dropdown = await page.getByPlaceholder('Type to Select Countries');

        await dropdown.fill(input);

        await page.waitForSelector("//li[@class='ui-menu-item']/div")//

        //await page.waitForTimeout(2000) // Static timeout
        //await page.locator("(//li[@class='ui-menu-item']/div)[16]").click()
        let countries = await page.locator("//div[@class='ui-menu-item-wrapper']").all();
        //await countries.click();
        //console.log(countries);

        for(let conuntry of await countries){

            let text = await conuntry.textContent()
           console.log(text?.toLowerCase());

           await expect(text?.toLowerCase()).toContain(input);

           if(text === select){
            await conuntry.click()
           }
            
        }
        expect(await dropdown.inputValue()).toBe(select);
        //expect(await countries.textContent()).toBe('India')
    })

    test('Frames Handling', async({page})=>{

        await page.locator('#checkBoxOption1').check()

        const frame = await page.frameLocator('#courses-iframe')

        await frame.locator('//a[@href="consulting"]').first().click()

        await page.waitForTimeout(3000);

        await page.locator('#checkBoxOption2').check()

        await frame.locator('//a[@href="mentorship"]').first().click()
    })

    test('Alert/Dialog Handling', async({page})=>{

        await page.locator('#checkBoxOption1').check()

        await page.locator('#alertbtn').click()

        //await page.fill('#name', "Jay");

        await page.on('dialog', async(dialog)=>{
            //await dialog.dismiss();
            await dialog.accept();
            console.log(await dialog.message())
            //expect(await dialog.message()).toContain('Jay')
            expect(await dialog.message()).toContain('Are you sure you want to confirm')
        })

        await page.locator('#confirmbtn').click()

        await page.locator('#checkBoxOption2').check()

    })

    test('New tab/window Handling', async({page})=>{

        const [newPage] = await Promise.all([
            page.waitForEvent('popup'),
            page.locator('#openwindow').click()
        ])

        const message =await newPage.locator("//h1/span").nth(0).textContent()

        console.log(message)

        await page.locator('#checkBoxOption1').click()  // locate using ID


        

    })

    test('File download Handling', async({page})=>{
        await page.goto("https://practice.expandtesting.com/download");

        const [download] = await Promise.all([
            page.waitForEvent('download'),
            page.locator("//a[contains(@href, '1797245026224')]").click()
        ])

        await download.saveAs('C:/Users/Admin/Desktop/Prcatice code/Nov_Batch_7T8PM/test-results/downloads/textfile.txt')
        console.log(await download.path())
        
    })

    test('File upload Handling', async({page})=>{
        await page.goto("https://practice.expandtesting.com/upload");

        await page.setInputFiles('#fileInput', 'C:/Users/Admin/Desktop/Prcatice code/Nov_Batch_7T8PM/test-results/downloads/textfile.txt')

        //await page.setInputFiles('#fileInput', []) // It will clear the existing file uploads

       await page.click('#fileSubmit');

       expect(await page.locator('//h1').textContent()).toBe('File Uploaded!');
    })

})

