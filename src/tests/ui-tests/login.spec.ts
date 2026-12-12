import {test, expect} from "../../fixtures/hooks-fixture";
import loginData from '../../test-data/login-data.json';

// test.beforeEach("Before Each Hook", async({ webLoginPage})=>{
//     await webLoginPage.webPageLoad();
// });

// test.afterEach("Before Each Hook", async({ homePage})=>{
//     await homePage.logout();
// });

test.use({ storageState : {
        cookies: [],
        origins: []
}});

test('User should Login with valid username and valid password',{ 
    tag: ['@UI', '@UAT'],
    annotation: {
        type: "Test case link",
        description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/edit/5/"
    }
}, async ({ page, loginPage, dashBoardPage, gotoUrl }) => {
    //await loginPage.webPageLoad();
    // await loginPage.enterUsername(process.env.USER!);
    // await loginPage.enterPassword(process.env.PASS!);
    // await loginPage.clickSignInBtn();
    await loginPage.loginWithUserInput(process.env.USER!,process.env.PASS!);
    await page.waitForTimeout(1000);
    await dashBoardPage.isDashboardTitleIsVisible();
});

test.describe('Invalid Login Tests',{
    tag: '@InvalidLogin',
    annotation: {
        type: "Test group link",  //Story link
        description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/edit/5/"
    }
},()=>{
    test('User should not able to Login with invalid password',{ 
        tag: ['@UI', '@UAT'],
        annotation: {
            type: "Test case link",
            description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/edit/5/"
        }
    }, async ({ page,loginPage, gotoUrl }) => {
        await loginPage.loginWithUserInput(process.env.USER!,loginData.invalid_password);
        await page.waitForTimeout(1000);
        expect(await loginPage.getInvalidCredentialsMessageLocator()).toHaveText(loginData.invalid_credentials_message);
    });
    
    test('User should not able to Login with invalid user',{ 
        tag: ['@UI', '@UAT'],
        annotation: {
            type: "Test case link",
            description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/edit/5/"
        }
    }, async ({ page, loginPage, gotoUrl }) => {
        await loginPage.loginWithUserInput(loginData.invalid_user,process.env.PASS!);
        await page.waitForTimeout(1000);
        expect(await loginPage.getInvalidCredentialsMessageLocator()).toHaveText(loginData.invalid_credentials_message);
    });
    
    test('User should not able to Login with both an invalid user and invalid password',{ 
        tag: ['@UI', '@UAT'],
        annotation: {
            type: "Test case link",
            description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/edit/5/"
        }
    }, async ({ page, loginPage, gotoUrl }) => {
        await loginPage.loginWithUserInput(loginData.invalid_user,loginData.invalid_password);
        await page.waitForTimeout(1000);
        expect(await loginPage.getInvalidCredentialsMessageLocator()).toHaveText(loginData.invalid_credentials_message);
    });

})


