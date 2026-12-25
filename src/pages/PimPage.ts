import {Page, Locator, expect} from '@playwright/test';
import { BasePage } from './BasePage';

export class PimPage extends BasePage{

    private readonly AddButton: Locator;
    private readonly empFirstName: Locator;
    private readonly empMiddleName: Locator;
    private readonly empLastName: Locator;
    private readonly saveBtn: Locator;
    private readonly empId: Locator;
    private readonly message: Locator;
    private readonly employeeNameHeading: Locator;
    private readonly profilePicture: Locator;
    private readonly uplImagebutton: Locator;

    constructor(page: Page){
        super(page);
        this.AddButton=this.page.locator("//button[normalize-space()='Add']");
        this.empFirstName=this.page.locator("input[name='firstName']");
        this.empMiddleName=this.page.getByRole('textbox', {name: 'Middle Name', exact: true});
        this.empLastName=this.page.locator("input[name='lastName']");
        this.saveBtn=this.page.locator("//button[normalize-space()='Save']");
        this.empId=this.page.locator("//label[normalize-space()='Employee Id']/parent::div/following-sibling::div/input");
        this.message=this.page.locator(".oxd-text--toast-title");
        this.employeeNameHeading=this.page.locator(".--strong");
        this.profilePicture=this.page.getByRole('img', { name: 'profile picture' }).nth(1);
        this.uplImagebutton=this.page.getByRole('button', { name: 'Choose File' });
    }

    async clickAddButton(){
        await this.click(this.AddButton);
    }

    async enterEmployeeFirstName(firstName: string){
        await this.fill(this.empFirstName,firstName);
    }

    async enterEmployeeMiddleName(middleName: string){
        await this.fill(this.empMiddleName,middleName);
    }

    async enterEmployeeLastName(lastName: string){
        await this.fill(this.empLastName,lastName);
    }

    async clickSave(){
        await this.click(this.saveBtn);
    }

    async getMessage(): Promise<string>{
        await this.waitForVisible(this.message);
        return await this.getText(this.message);
    }

    async getEmployeeId(): Promise<string>{
        return await this.getInputValue(this.empId);
    }

    async checkEmployeeNameHeadingVisible(){
       await expect.soft(this.employeeNameHeading).toBeVisible();
    }

    async addEmployee(firstName: string, lastName: string, middleName?:string){
        await this.clickAddButton();
        await this.enterEmployeeFirstName(firstName);
        if(middleName){
            await this.enterEmployeeMiddleName(middleName);
        }
        await this.enterEmployeeLastName(lastName);
        await this.clickSave();
    }

    async clickProfilePicture(){
        await this.click(this.profilePicture);
    }

    async uploadProfileimage(imgPath: string ): Promise<void>{
        await this.uplImagebutton.setInputFiles(imgPath);
        await this.click(this.saveBtn);
    }
    
}