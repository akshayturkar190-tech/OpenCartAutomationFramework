
import { test, expect, APIResponse, request } from '@playwright/test'

let auth_token = {
  Authorization: 'Bearer demo-token'
};

test('get the user data with GET request', async ({ request }) => {
  let response = await request.get('https://gorest.in/public/v2/users', {

    headers: auth_token
  });
  //console.log(response);
  let jsonbody = await response.json();
  console.log(jsonbody);
  console.log(response.status());
  console.log(response.statusText());

  expect(response.status()).toBe(200);

});

test('create the user data with POST request', async ({ request }) => {

  let userData =
  {
    name: 'akshay Singh',
    email: `pwAutomation_${Date.now()}@opencart.com`,
    gender: 'female',
    status: 'inactive'
  }
  let response = await request.post('https://gorest.in/public/v2/users', {
    headers: auth_token,
    data: userData
  });

  let jsonbdy = await response.json();
  console.log(jsonbdy);
  console.log(response.status());
  console.log(response.statusText());

  expect(response.status()).toBe(201);

});

test('update the user data with PUT request', async ({ request }) => {
  let userData =
  {
    name: 'akkys Singh',
    email: 'akkys.singh1234@example.com',
    gender: 'male',
    status: 'active'
  }
  let response = await request.put('https://gorest.in/public/v2/users/1021', {
    headers: auth_token,
    data: userData
  });

  let jsonbdy = await response.json();
  console.log(jsonbdy);
  console.log(response.status());
  console.log(response.statusText());

  expect(response.status()).toBe(200);



});

test('delete the user data with DELETE request', async ({ request }) => {
  let response = await request.delete('https://gorest.in/public/v2/users/1021', {

    headers: auth_token
  });
  //console.log(response);

  console.log(response.status());
  console.log(response.statusText());

  expect(response.status()).toBe(204);

});
