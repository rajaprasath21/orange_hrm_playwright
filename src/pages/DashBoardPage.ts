import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";


export class DashBoardPage extends BasePage{

    private readonly dashboardHeading : Locator;

    constructor(page: Page){
        super(page);
        this.dashboardHeading=this.page.locator("//h6[text()='Dashboard']");
    }

    /**
     * This method assertion for Dashboard headind visible
     */
    async isDashboardTitleIsVisible(){
        await expect(this.dashboardHeading).toBeVisible();
        //return await this.isVisible(this.dashboardHeading);
    }

    /**
     * This method to return the DashBoard page headig
     * @returns dashboardHeading
     */
    async getdashboardHeadingLocator(): Promise<Locator> {
        return this.dashboardHeading;
    }

}