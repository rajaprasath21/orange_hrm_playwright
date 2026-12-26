import { test, expect} from '../../fixtures/hooks-fixture';
import { RandomGeneration} from '../../utils/RandomGeneration';
import pimData from '../../test-data/ui/pim-data.json';

test.describe.configure({ mode: 'serial' });

test.describe("Employee Creation tests", {
    tag: ['@EmployeeCreation'],
    annotation: {
        type: "Test group link",
        description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/edit/5/"
    }
},()=>{

    test("Add Employee with new name & upload the profile picture",{ 
        tag: ['@UI', '@UAT'],
        annotation: {
            type: "Test case link",
            description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/edit/5/"
        }
    }, async({ page, gotoUrl, homePage, pimPage })=>{
    
        await test.step('Open the PIM Menu', async()=>{
            await homePage.clickPimMenu();
        });
    
        await test.step('Adding the employee with new name', async()=>{
            await pimPage.addEmployee(RandomGeneration.generateAlphaNumeric(8),RandomGeneration.generateAlphaNumeric(8));
        });
    
        await test.step('Verifying the success message', async()=>{
            const message=await pimPage.getMessage();
            pimPage.attachScreenshot("Verifying the success message",test);
            expect.soft(message).toContain(pimData.success_message);
        });
    
        await test.step('Verifying Employee heading for created employee is visible or not', async()=>{
            await pimPage.checkEmployeeNameHeadingVisible();
            //pimPage.attachScreenshot("Verifying Employee heading for created employee",test);
            const empId= await pimPage.getEmployeeId();
            console.log("Emp Id: "+empId);
        });

        await test.step('Upload the profile picture & Verify the message', async()=>{
            await pimPage.clickProfilePicture();
            await pimPage.uploadProfileimage("src/test-data/images/profile-picture.png");
            const message=await pimPage.getMessage();
            expect.soft(message).toContain(pimData.success_message);
            pimPage.attachScreenshot("Profile Picture",test);
        });
   
    })
    
    test("Add Employee with existing name",{ 
        tag: ['@UI', '@UAT', '@DEV'],
        annotation: {
            type: "Test case link",
            description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/edit/5/"
        }
    }, async({ page, gotoUrl, homePage, pimPage })=>{
    
        await test.step('Open the PIM Menu', async()=>{
            await homePage.clickPimMenu();
        });
    
        await test.step('Adding the employee with existing name', async()=>{
            await pimPage.addEmployee(pimData.first_name,pimData.last_name);
        });
    
        await test.step('Verifying the success message', async()=>{
            const message=await pimPage.getMessage();
            pimPage.attachScreenshot("Verifying the success message",test);
            expect.soft(message).toContain(pimData.success_message);
        });
    
        await test.step('Verifying Employee heading for created employee is visible or not', async()=>{
            await pimPage.checkEmployeeNameHeadingVisible();
            pimPage.attachScreenshot("Verifying Employee heading for created employee",test);
            const empId= await pimPage.getEmployeeId();
            console.log("Emp Id: "+empId);
        });
    
    })

    test("Add Employee with existing name & middle name",{ 
        tag: ['@UI', '@UAT', '@DEV'],
        annotation: {
            type: "Test case link",
            description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/edit/5/"
        }
    }, async({ page, gotoUrl, homePage, pimPage })=>{
    
        await test.step('Open the PIM Menu', async()=>{
            await homePage.clickPimMenu();
        });
    
        await test.step('Adding the employee with existing name', async()=>{
            await pimPage.addEmployee(pimData.first_name,pimData.last_name, pimData.middle_name);
        });
    
        await test.step('Verifying the success message', async()=>{
            const message=await pimPage.getMessage();
            pimPage.attachScreenshot("Verifying the success message",test);
            expect.soft(message).toContain(pimData.success_message);
        });
    
        await test.step('Verifying Employee heading for created employee is visible or not', async()=>{
            await pimPage.checkEmployeeNameHeadingVisible();
            pimPage.attachScreenshot("Verifying Employee heading for created employee is visible or not",test);
            const empId= await pimPage.getEmployeeId();
            console.log("Emp Id: "+empId);
        });
    
    })

    

})

// test("Add Employee with new name",{ 
//     tag: ['@UI', '@UAT'],
//     annotation: {
//         type: "Test case link",
//         description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/edit/5/"
//     }
// }, async({ page, gotoUrl, homePage, pimPage })=>{

//     await test.step('Open the PIM Menu', async()=>{
//         await homePage.clickPimMenu();
//     });

//     await test.step('Adding the employee with new name', async()=>{
//         await pimPage.addEmployee(RandomGeneration.generateAlphaNumeric(8),RandomGeneration.generateAlphaNumeric(8));
//     });

//     await test.step('Verifying the success message', async()=>{
//         const message=await pimPage.getMessage();
//         expect.soft(message).toContain(pimData.success_message);
//     });

//     await test.step('Verifying Employee heading for created employee is visible or not', async()=>{
//         await pimPage.checkEmployeeNameHeadingVisible();
//         const empId= await pimPage.getEmployeeId();
//         console.log("Emp Id: "+empId);
//     });

// })

// test("Add Employee with existing name",{ 
//     tag: ['@UI', '@UAT', '@DEV'],
//     annotation: {
//         type: "Test case link",
//         description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/edit/5/"
//     }
// }, async({ page, gotoUrl, homePage, pimPage })=>{

//     await test.step('Open the PIM Menu', async()=>{
//         await homePage.clickPimMenu();
//     });

//     await test.step('Adding the employee with existing name', async()=>{
//         await pimPage.addEmployee(pimData.first_name,pimData.last_name);
//     });

//     await test.step('Verifying the success message', async()=>{
//         const message=await pimPage.getMessage();
//         pimPage.attachScreenshot("Verifying the success message",test);
//         expect.soft(message).toContain(pimData.success_message);
//     });

//     await test.step('Verifying Employee heading for created employee is visible or not', async()=>{
//         await pimPage.checkEmployeeNameHeadingVisible();
//         pimPage.attachScreenshot("Verifying the success message",test);
//         const empId= await pimPage.getEmployeeId();
//         console.log("Emp Id: "+empId);
//     });

// })