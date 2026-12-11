
import { apiHelper } from '../../src/api/ApiHelper';
import { test, expect } from '../../src/fixtures/apifixtures';

const TOKEN = process.env.API_TOKEN;

let AUTH_HEADER = {
  Authorization: `Bearer ${TOKEN}`

};
let userId: number;

test.describe.serial('runing end to end rest crud apis test', () => {
  test('GET Api test -get all the users', async ({ apiHelper }) => {
    let response = await apiHelper.get('/public/v2/users', AUTH_HEADER);
    expect(response.status).toBe(200);
    expect(response.body.length).toBeGreaterThan(0);

  })

  test('POST api-create a user', async ({ apiHelper }) => {

    let userData = {
      name: 'aakyys T',
      email: `akshay_pw_${Date.now()}@opespec.com`,
      gender: 'male',
      status: 'inactive'
    };

    let response = await apiHelper.post('/public/v2/users', userData, AUTH_HEADER);
    expect(response.status).toBe(201);
    userId = response.body.id;
    expect(response.body.name).toBe('aakyys T');
    console.log('created user id ', userId);
  });
  test('PUT API--update the  user', async ({ apiHelper }) => {

    let userData = {
      name: 'aakyys T testing',
      status: 'active'
    };

    let response = await apiHelper.put(`/public/v2/users/${userId}`, userData, AUTH_HEADER);
    expect(response.status).toBe(200);
    expect(response.body.name).toBe(userData.name);
    expect(response.body.status).toBe(userData.status);
  });
  test('DELETE API--update the  user', async ({ apiHelper }) => {
    let response = await apiHelper.delete(`/public/v2/users/${userId}`, AUTH_HEADER);
    expect(response.status).toBe(204);

  });
});

