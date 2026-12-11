import {Page, Locator, expect} from '@playwright/test';
import { BasePage } from './BasePage';


export class PimPage extends BasePage{

    private readonly AddButton: Locator;
    private readonly empFirstName: Locator;
    private readonly empLastName: Locator;
    private readonly saveBtn: Locator;
    private readonly empId: Locator;
    private readonly message: Locator;
    private readonly employeeNameHeading: Locator;

    constructor(page: Page){
        super(page);
        this.AddButton=this.page.locator("//button[normalize-space()='Add']");
        this.empFirstName=this.page.locator("input[name='firstName']");
        this.empLastName=this.page.locator("input[name='lastName']");
        this.saveBtn=this.page.locator("//button[normalize-space()='Save']");
        this.empId=this.page.locator("//label[normalize-space()='Employee Id']/parent::div/following-sibling::div/input");
        this.message=this.page.locator(".oxd-text--toast-title");
        this.employeeNameHeading=this.page.locator(".--strong");
    }

    async clickAddButton(){
        await this.click(this.AddButton);
    }

    async enterEmployeeFirstName(firstName: string){
        await this.fill(this.empFirstName,firstName);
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
        //await this.page.waitForTimeout(5000);
        //await this.waitForVisible(this.employeeNameHeading);
       await expect.soft(this.employeeNameHeading).toBeVisible();
    }

    async addEmployee(firstName: string, lastName: string){
        await this.clickAddButton();
        await this.enterEmployeeFirstName(firstName);
        await this.enterEmployeeLastName(lastName);
        await this.clickSave();
    }
    
}