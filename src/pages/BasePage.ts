import {Locator,Page, expect} from "@playwright/test";

export class BasePage{

    constructor(protected page: Page){
    }

    protected async  click(locator: Locator): Promise<void>{
        //await this.waitForVisible(locator);
        await locator.click();
    }

    protected async fill(locator: Locator,value: string): Promise<void>{
        await locator.fill(value);
    }

    protected async doubleClick(locator: Locator): Promise<void>{
        await locator.dblclick();
    }

    protected async rightClick(locator: Locator): Promise<void>{
        await locator.click({ button: "right"});
    }

    protected async check(locator: Locator): Promise<void>{
        await locator.check();
    }

    protected async uncheck(locator: Locator): Promise<void>{
        await locator.uncheck();
    }

    protected async getText(locator: Locator): Promise<string>{
        return (await locator.textContent()) ?? "";
    }

    protected async getInputValue(locator: Locator): Promise<string>{
        return (await locator.inputValue()) ?? "";
    }

    protected async getAttributeValue(locator: Locator): Promise<string>{
        return (await locator.getAttribute('value')) ?? "";
    }

    protected async clear(locator: Locator): Promise<void>{
        await locator.clear();
    }

    protected async hover(locator: Locator): Promise<void>{
        await locator.hover();
    }

    protected async isVisible(locator: Locator): Promise<boolean>{
        return await locator.isVisible();
    }


    protected async waitForVisible(locator: Locator): Promise<void>{
        await locator.waitFor({state: "visible"});
    }

    protected async waitForVisibleWithTimeout(locator: Locator, waitTime: number): Promise<void>{
        await locator.waitFor({state: "visible", timeout: waitTime});
    }

    protected async waitForHidden(locator: Locator): Promise<void>{
        await locator.waitFor({state: "hidden"});
    }

    protected async waitForHiddenWithTimeout(locator: Locator, waitTime: number): Promise<void>{
        await locator.waitFor({state: "hidden", timeout: waitTime});
    }

    protected async selectByText(locator: Locator, text: string): Promise<void>{
        await locator.selectOption({ label : text });
    }
 
    protected async selectByValue(locator: Locator, value: string): Promise<void>{
        await locator.selectOption(value);
    }
 
    protected async scrollIntoView(locator: Locator): Promise<void>{
        await locator.scrollIntoViewIfNeeded();
    }

    protected async verifyText(locator: Locator, expectedText: string): Promise<void>{
        await expect(locator).toHaveText(expectedText);
    }
 
    protected async verifytitle(expectedTitle: string): Promise<void>{
        await expect(this.page).toHaveTitle(expectedTitle);
    }

    async attachScreenshot(screenshotName: string, test: any): Promise<void> {

        await test.info().attach(screenshotName, {
            body: await this.page.screenshot(),
            contentType: 'image/png'
        });
    }

}
