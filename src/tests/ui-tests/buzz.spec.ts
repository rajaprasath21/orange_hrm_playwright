import {test, expect} from '../../fixtures/hooks-fixture';
import { RandomGeneration } from '../../utils/RandomGeneration';

test('Posting the new post in Buzz',{
    tag: ['@QA', '@DEV', '@SAMPLE'],
    annotation: {
        type: "Test Case link",
        description: "Link: "
    }
}, async({ page, gotoUrl, homePage, buzzPage })=>{

    await test.step('Open the Buzz menu', async()=>{
        //await page.waitForLoadState();
        await homePage.clickBuzzMenu();
    })

    await test.step('Entering the Post content', async()=>{
        await buzzPage.enterPostContent(RandomGeneration.generateAlphaNumeric(50));
    })

    await test.step('Clicking the Post Button', async()=>{
        await buzzPage.clickPostBtn();
    })

    await test.step('Verify the success message', async()=>{      
        const message=await buzzPage.getMessage();
        await buzzPage.attachScreenshot('Verify the success message',test);
        expect(message).toContain('Success');
    })

})