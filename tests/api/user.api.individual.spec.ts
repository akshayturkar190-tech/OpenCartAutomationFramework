
import { apiHelper } from '../../src/api/ApiHelper';
import { test, expect } from '../../src/fixtures/apifixtures';

const TOKEN = process.env.API_TOKEN;

let AUTH_HEADER = {
    Authorization: `Bearer ${TOKEN}`

};

async function CreateAuser(apiHelper: any) {

    let userData = {
        name: 'akkys',
        email: `garimabisen${Date.now()}@opespec.com`,
        gender: 'female',
        status: 'active'
    };
    let response = await apiHelper.post('/public/v2/users', userData, AUTH_HEADER);
    expect(response.status).toBe(201);
    return response.body;

}
//Test 1:Create a user test +verify :AAA
 //POST --->userID--->GET/userID--->verify 

 test('Create a  user ' , async ({apiHelper})=>
{
    //create a user
    let userResponse= await CreateAuser(apiHelper);

    //get a user
    let getResponse=await apiHelper.get(`/public/v2/users${userResponse.id}`, AUTH_HEADER);
    expect(getResponse.status).toBe(200);
    expect(getResponse.body.name).toBe('akkys')
});