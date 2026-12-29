import {test} from '../fixture/login.js'


test('testcase name', async({login})=>{   // page is browser new tab
    await login.goto("https://www.amazon.in/");
    //await login.pause()
})