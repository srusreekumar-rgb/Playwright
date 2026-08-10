const { test , expect} = require("@playwright/test");
test("@api get request-fetch users",async({request})=>
{

    const response=await request.get("https://jsonplaceholder.typicode.com/users")
    expect(await response.ok()).toBeTruthy()
    const body=await response.json()
    expect(body.length).toBeGreaterThan(0)
    console.log(body[0].name)
    console.log(body)

})
test('@api POST Request - Create User', async ({ request }) => {

  const response = await request.post('https://jsonplaceholder.typicode.com/users',
    {
      data: {
        name: 'John',
        email: 'john@gmail.com',
        username: 'john123'
      }
    })

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.name).toBe('John');
  expect(responseBody.email).toBe('john@gmail.com');
  expect(responseBody.username).toBe('john123');
})