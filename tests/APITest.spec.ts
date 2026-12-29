import { test, expect } from '../fixture/api.ts';


test.describe('API testcases', async()=>{

    test('GET api testing', async({request})=>{

        const response = await request.get('https://api.qaautomationlabs.com/v1/users/1');

        const body = await response.json();
        console.log(body)

        expect(response.status()).toBe(200)
        expect(response.statusText()).toBe("OK");

        expect(body.data.id).toBe(1)
        expect(body.data.username).toBe("priya.rossi1")
        expect(body.data.status).toBe("invited")
        expect(body.meta.requestId).toBeDefined()
        expect(body.meta.responseTimeMs).toBeLessThan(2)

    })

    test('POST api testing', async({request})=>{

        const response = await request.post('https://api.qaautomationlabs.com/v1/users', {
            data: {
                    "firstName": "weywerhsdrhsdrfhsdfhstkjsfgjdfgkdfjkgdfk",
                    "lastName": "Lovelace",
                    "email": "ram@qalabs.com",
                },
            });

        console.log(response)
        const body = await response.json();
        console.log(body)
  
        expect(response.status()).toBe(201)
        expect(response.statusText()).toBe("Created");

        expect(body.data.id).toBe(51)
        // expect(body.data.username).toBe("priya.rossi1")
        // expect(body.meta.requestId).toBeDefined()
        // expect(body.meta.responseTimeMs).toBeLessThan(2)

    })

    test('PUT api testing', async({request})=>{

        const response = await request.put('https://api.qaautomationlabs.com/v1/users/1', {
            data: {
                    "firstName": "weywerhsdrhsdrfhsdfhstkjsfgjdfgkdfjkgdfk",
                    "lastName": "Lovelace",
                    "email": "ram@qalabs.com",
                    "username": "ram@12345"
                },
            });

        console.log(response)
        const body = await response.json();
        console.log(body)
  
        expect(response.status()).toBe(200)
        expect(response.statusText()).toBe("OK");

        expect(body.data.id).toBe(1)
        expect(body.data.username).toBe("ram@12345")
        // expect(body.meta.requestId).toBeDefined()
        // expect(body.meta.responseTimeMs).toBeLessThan(2)

    })

    test('PATCH api testing', async({request})=>{

        const response = await request.patch('https://api.qaautomationlabs.com/v1/users/1', {
            data: {
                    "status": "active",
                },
            });

        console.log(response)
        const body = await response.json();
        console.log(body)
  
        expect(response.status()).toBe(200)
        expect(response.statusText()).toBe("OK");

        expect(body.data.id).toBe(1)
        expect(body.data.status).toBe("active")
        expect(body.data.status).toBeDefined()
        // expect(body.meta.responseTimeMs).toBeLessThan(2)

    })

    test('DELETE api testing', async({request})=>{

        const response = await request.delete('https://api.qaautomationlabs.com/v1/users/1');

        console.log(response)
        //const body = await response.json();
        //console.log(body)
  
        expect(response.status()).toBe(204)
        expect(response.statusText()).toBe("No Content");

        // expect(body.data.id).toBe(1)
        // expect(body.data.status).toBe("active")
        // expect(body.data.status).toBeDefined()
        // expect(body.meta.responseTimeMs).toBeLessThan(2)

    })

    test('GET api testing with fixture', async({apiClient})=>{

        const response = await apiClient.get('/v1/users/1');

        console.log(response)
        // const body = await response.json();
        // console.log(body)
  
        expect(response.status()).toBe(200)
        expect(response.statusText()).toBe("OK");

    })

    test('Network mocking and interception', async({page})=>{

        const mockedUsers = [{ id: 1, name: 'John Doe' }];

        await page.route('**/api/users', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                headers: { 'access-control-allow-origin': '*' },
                body: JSON.stringify(mockedUsers),
            });

            //route.continue()
        });

        const response = await page.evaluate(async () => {
            const apiResponse = await fetch('https://api.qaautomationlabs.com/api/users');
            return {
                status: apiResponse.status,
                users: await apiResponse.json(),
            };
        });

        expect(response.status).toBe(200);
        expect(response.users).toEqual(mockedUsers);

    })

    test('networking', async({page})=>{

        const mockedUser = {
            name: 'abcd',
            age: 10,
            city: 'chennai',
        };

        await page.route('https://api.qaautomationlabs.com/v1/users/1', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                json: mockedUser,
            });
        });

        const response = await page.goto('https://api.qaautomationlabs.com/v1/users/1');

        expect(response).not.toBeNull();
        expect(response?.status()).toBe(200);
        expect(await response?.json()).toEqual(mockedUser);
    })

    test('API Interception and mocking', async({page})=>{

        const mockRes = {
                    name: 'abcd',
                    age: 23,
                    city: 'chennai'
                }
        const mockerrRes = {
                    errorMessage: 'Internal server error',
                }


        await page.route('https://api.qaautomationlabs.com/v1/users/1', async(route)=>{

            route.fulfill({
                status: 500,
                body:JSON.stringify(mockerrRes)
            })
            //route.continue()
            //route.abort()
        })

        const res = await page.goto('https://api.qaautomationlabs.com/v1/users/1')

        console.log(res)
        expect(res?.status()).toBe(500)
    })
})