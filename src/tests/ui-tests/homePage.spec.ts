import {test, expect} from '../../fixtures/hooks-fixture';

test('Verify the visibility of All menus',{
    tag: ['@VISUAL', '@QA','@UAT','@DEV'],
    annotation: {
        type: "Testcase Link",
        description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/edit/5/"
    }
},async({ gotoUrl, homePage })=>{

    await test.step('Verifying orangeHRM Logo is visible or not',async()=>{
        //await expect(await homePage.orangeHRMLogoLocator()).toHaveScreenshot("OrangeHrmLogo.png");
        await expect(await homePage.orangeHRMLogoLocator()).toBeVisible();
    })

    await test.step('Verifying Admin menu is visible or not',async()=>{
        await homePage.isAdminMenuVisible();
    })

    await test.step('Verifying PIM menu is visible or not',async()=>{
        await homePage.isPimMenuVisible();
    })

    await test.step('Verifying Leave menu is visible or not',async()=>{
        await homePage.isLeaveMenuVisible();
    })

    await test.step('Verifying Time menu is visible or not',async()=>{
        await homePage.isTimeMenuVisible();
    })

    await test.step('Verifying Recruitment menu is visible or not',async()=>{
        await homePage.isRecruitmentMenuVisible();
    })

    await test.step('Verifying My Info menu is visible or not',async()=>{
        await homePage.isMyInfoMenuVisible();
    })

    await test.step('Verifying Performance menu is visible or not',async()=>{
        await homePage.isPerformanceMenuVisible();
    })

    await test.step('Verifying Dashboard menu is visible or not',async()=>{
        await homePage.isDashboardMenuVisible();
    })

    await test.step('Verifying Directory menu is visible or not',async()=>{
        await homePage.isDirectoryMenuVisible();
    })

    await test.step('Verifying Maintenance menu is visible or not',async()=>{
        await homePage.isMaintenanceMenuVisible();
    })

    await test.step('Verifying Claim menu is visible or not',async()=>{
        await homePage.isClaimMenuVisible();
    })

    await test.step('Verifying Buzz menu is visible or not',async()=>{
        await homePage.isBuzzMenuVisible();
    })
})


