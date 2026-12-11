
import { test as baseTest } from '@playwright/test';
import { apiHelper } from '../api/ApiHelper';


//define type of the api fixtures

type ApiFixtures = {

    apiHelper: apiHelper

}

export let test = baseTest.extend<ApiFixtures>({

    apiHelper: async ({ request }, use) => {
        let ApiHelper = new apiHelper(request, process.env.API_BASE_URL!);
        await use(ApiHelper);


    }

})

export { expect } from '@playwright/test';