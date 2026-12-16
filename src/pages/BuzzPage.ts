import { BasePage } from "./BasePage";
import { Page, Locator } from "@playwright/test";


export class BuzzPage extends BasePage{

    private readonly postTextBox: Locator;
    private readonly postBtn: Locator;
    private readonly message: Locator;

    constructor(page: Page){
        super(page);
        this.postTextBox=this.page.getByRole('textbox', {name: `What's on your mind?`});
        this.postBtn=this.page.getByRole('button', { name: 'Post', exact: true });
        this.message=this.page.locator('.oxd-text--toast-title'); //getByText('Success', { exact: true});
    }

    async enterPostContent(value: string){
        await this.fill(this.postTextBox,value);
    }

    async clickPostBtn(){
        await this.click(this.postBtn);
    }

    async getMessage(): Promise<string>{
        await this.waitForVisible(this.message);
        return await this.getText(this.message);
    }

}

