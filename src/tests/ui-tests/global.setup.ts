import { test,expect } from '../../fixtures/hooks-fixture';

test("Global Setup for Auto Login", async({ page, loginPage, dashBoardPage})=>{

    await test.step('Loading the URL', async()=>{
        await loginPage.pageLoad();
    })
    
    await test.step('Login into the application', async()=>{
        await loginPage.login();
        await page.waitForURL( process.env.URL! +"web/index.php/dashboard/index");
    })

    await test.step('Verifying the Dashboard is visible or not', async()=>{
        await dashBoardPage.isDashboardTitleIsVisible(); 
    })

    await test.step('Storing the authentication state', async()=>{
        await page.context().storageState({ path : "./playwright/.auth/auth.json"});
    })

})