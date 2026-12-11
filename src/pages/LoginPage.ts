import {Locator, Page} from "@playwright/test";
import { BasePage} from "./BasePage";
//import { ConfigManager } from "../config/ConfigManager";

export class LoginPage extends BasePage{
    private readonly usernameField: Locator;
    private readonly passwordField: Locator;
    private readonly signInBtn: Locator;
    private readonly invalidCredentialsMessage: Locator;

    constructor(page: Page){
        super(page);
        this.usernameField=this.page.locator("input[name='username']");
        this.passwordField=this.page.locator("input[name='password']");
        this.signInBtn=this.page.locator("button[type='submit']");
        this.invalidCredentialsMessage=this.page.locator(".oxd-alert-content-text");
    }

    /**
     * Method for entering the username
     * @param username 
     */
    async enterUsername(username: string): Promise<void>{
        await this.fill(this.usernameField,username);
    }

    /**
     * Method for entering the password
     * @param password 
     */
    async enterPassword(password: string): Promise<void>{
        await this.fill(this.passwordField,password);
    }

    /**
     * Method for click the SignIn button
     */
    async clickSignInBtn(): Promise<void>{
        await this.click(this.signInBtn);
    }

    /**
     * This method to load the web url
     */
    async pageLoad(): Promise<void>{
        await this.page.goto(process.env.URL! + "web/index.php/auth/login", { waitUntil: "load", timeout: 12000 });
    }

    /**
     * This method will login the application
     */
    async login(): Promise<void>{
        await this.fill(this.usernameField,process.env.USER!);
        await this.fill(this.passwordField,process.env.PASS!);        
        await this.click(this.signInBtn);
        await this.page.waitForTimeout(1000);
    }

    /**
     * This method to login with parameter 
     * @param username 
     * @param password 
     */
    async loginWithUserInput(username: string, password: string): Promise<void>{
        await this.fill(this.usernameField,username);
        await this.fill(this.passwordField,password);
        await this.click(this.signInBtn);
        await this.page.waitForTimeout(1000);
    }

    // async getInvalidCredentialsMessage(): Promise<string>{
    //     return await this.getText(this.invalidCredentialsMessage);
    // }

    /**
     * This method return the invalid creadential message locator
     * @returns InvalidCredentialsMessageLocator
     */
    async getInvalidCredentialsMessageLocator(): Promise<Locator> {
        return this.invalidCredentialsMessage;
    }

}