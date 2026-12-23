import { request } from '@playwright/test';
import { test as base} from '../fixtures/page-fixture';
import CommonApiUtils from '../utils/CommonApiUtils';


type comonFixtureType={
    commonApiUtils: CommonApiUtils
}

export const test=base.extend<comonFixtureType>({
    commonApiUtils: async({ request }, use)=>{
        use(new CommonApiUtils(request))
    }
})

export {expect} from "@playwright/test";