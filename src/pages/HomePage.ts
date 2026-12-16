import { Locator, Page, expect } from "@playwright/test";
import { BasePage} from "./BasePage";

export class HomePage extends BasePage{
    private readonly userDropdown: Locator;
    private readonly logoutOption: Locator;
    private readonly orangeHrmLogo: Locator;
    private readonly adminMenu: Locator;
    private readonly pimMenu: Locator;
    private readonly leaveMenu: Locator;
    private readonly timeMenu: Locator;
    private readonly recruitmentMenu: Locator;
    private readonly myInfoMenu: Locator;
    private readonly performanceMenu: Locator;
    private readonly dashboardMenu: Locator;
    private readonly directoryMenu: Locator;
    private readonly maintenanceMenu: Locator;
    private readonly claimMenu: Locator;
    private readonly buzzMenu: Locator;

    constructor(page: Page){
        super(page);
        this.userDropdown=this.page.locator(".oxd-userdropdown-name");
        this.logoutOption=this.page.locator("//li/a[text()='Logout']");
        this.orangeHrmLogo=this.page.locator("img[alt='client brand banner']");
        this.adminMenu=this.page.locator("//span[text()='Admin']")
        this.pimMenu=this.page.locator("//span[text()='PIM']");
        this.leaveMenu=this.page.locator("//span[text()='Leave']");
        this.timeMenu=this.page.locator("//span[text()='Time']");
        this.recruitmentMenu=this.page.locator("//span[text()='Recruitment']");
        this.myInfoMenu=this.page.locator("//span[text()='My Info']");
        this.performanceMenu=this.page.locator("//span[text()='Performance']");
        this.dashboardMenu=this.page.locator("//span[text()='Dashboard']");
        this.directoryMenu=this.page.locator("//span[text()='Directory']");
        this.maintenanceMenu=this.page.locator("//span[text()='Maintenance']");
        this.claimMenu=this.page.locator("//span[text()='Claim']");
        this.buzzMenu=this.page.locator("//span[text()='Buzz']");
    }

    async logout(): Promise<void>{
        await this.click(this.userDropdown);
        await this.click(this.logoutOption);
        await this.page.waitForTimeout(1000);
    }

    async clickPimMenu(){
        await this.click(this.pimMenu);
    }

    async clickBuzzMenu(){
        await this.click(this.buzzMenu);
    }

    async orangeHRMLogoLocator(): Promise<Locator>{
        return await this.orangeHrmLogo;
    } 

    /**
     * This method to verify the Admin menu is visible or not
     * Assertion
     */
    async isAdminMenuVisible(){
        await expect(this.adminMenu).toBeVisible();
    }

    async isPimMenuVisible(){
        await expect(this.pimMenu).toBeVisible();
    }

    async isLeaveMenuVisible(){
        await expect(this.leaveMenu).toBeVisible();
    }

    async isTimeMenuVisible(){
        await expect(this.timeMenu).toBeVisible();
    }

    async isRecruitmentMenuVisible(){
        await expect(this.recruitmentMenu).toBeVisible();
    }

    async isMyInfoMenuVisible(){
        await expect(this.myInfoMenu).toBeVisible();
    }

    async isPerformanceMenuVisible(){
        await expect(this.performanceMenu).toBeVisible();
    }

    async isDashboardMenuVisible(){
        await expect(this.dashboardMenu).toBeVisible();
    }

    async isDirectoryMenuVisible(){
        await expect(this.directoryMenu).toBeVisible();
    }

    async isMaintenanceMenuVisible(){
        await expect(this.maintenanceMenu).toBeVisible();
    }

    async isClaimMenuVisible(){
        await expect(this.claimMenu).toBeVisible();
    }

    async isBuzzMenuVisible(){
        await expect(this.buzzMenu).toBeVisible();
    }

}