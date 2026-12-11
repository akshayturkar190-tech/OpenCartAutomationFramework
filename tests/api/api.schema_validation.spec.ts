
//schema--type of the response data
//ajv --node libr for the schema validation
// npm install ajv

import { test, expect } from '../../src/fixtures/apifixtures';
import { Ajv } from 'ajv';

const TOKEN = process.env.API_TOKEN;

let AUTH_HEADER = {
    Authorization: `Bearer ${TOKEN}`

};

//setup Ajv
let ajv = new Ajv();

//define json schema

let userSchema = {


    "type": "object",
    "properties": {
        "id": {
            "type": "number"
        },
        "name": {
            "type": "string"
        },
        "email": {
            "type": "string"
        },
        "gender": {
            "type": "string"
        },
        "status": {
            "type": "string"
        },
        
    },
    "required": [
        "id",
        "name",
        "email",
        "gender",
        "status",
        
    ]
};
let userArraySchema={
    "type":"array",
    "items":userSchema
}

test('post and get a user -->schema test', async ({ apiHelper }) => {
    let userData = {
        name: 'Akky Turkar',
        email: 'aksha33347557667@open.com',
        gender: 'male',
        status: 'active'
    };
    let response = await apiHelper.post('/public/v2/users', userData, AUTH_HEADER);
    expect(response.status).toBe(201);
    let userid = response.body.id;
    console.log('created user id is', userid);

    //get a user 

    let getUserresponse = await apiHelper.get(`/public/v2/users/${userid}`, AUTH_HEADER);
    expect((getUserresponse).status).toBe(200);
    
    //verify response schema
    
    let validate = ajv.compile(userSchema)
    let isSchemaValid = validate(getUserresponse.body);
    if (!isSchemaValid) {
        console.log('SCHEMA VALIDATION erros', validate.errors);
    }
    
    expect(isSchemaValid).toBeTruthy();


});
test('get  user -->array schema test', async ({ apiHelper }) => {
 

    //get all user 

    let getUsersresponse = await apiHelper.get(`/public/v2/users`, AUTH_HEADER);
    expect((getUsersresponse).status).toBe(200);
    
    //verify response schema
    
    let validate = ajv.compile(userArraySchema)
    let isSchemaValid = validate(getUsersresponse.body);
    if (!isSchemaValid) {
        console.log('SCHEMA VALIDATION erros', validate.errors);
    }
    
    expect(isSchemaValid).toBeTruthy();


});


