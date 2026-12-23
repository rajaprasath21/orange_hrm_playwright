import {test as base, expect } from "../fixtures/common-fixture";


type hooksFixture={
    gotoUrl: void;
    logout: void;
}

// interface hooksFixture{
//     gotoUrl: void;
//     logout: void;
// }

export const test=base.extend<hooksFixture>({
    gotoUrl: async({ loginPage },use)=>{
        await loginPage.pageLoad();
        await use();
    },
    logout: async({ homePage },use)=>{
        await use();
        await homePage.logout();
    }
})

//export {expect} from "@playwright/test";
export {expect};