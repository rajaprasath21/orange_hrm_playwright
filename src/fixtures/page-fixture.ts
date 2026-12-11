import {test as base} from "@playwright/test"
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage"; 
import { DashBoardPage } from "../pages/DashBoardPage";
import { PimPage } from "../pages/PimPage";

type fixture={
    loginPage: LoginPage;
    homePage: HomePage;
    dashBoardPage: DashBoardPage;
    pimPage: PimPage;
};

export const test =base.extend<fixture>({
    loginPage: async({ page },use)=>{
        await use(new LoginPage(page));
    },
    homePage: async({ page },use)=>{
        await use(new HomePage(page));
    },
    dashBoardPage: async({ page },use)=>{
        await use(new DashBoardPage(page));
    },
    pimPage: async({ page },use)=>{
        await use(new PimPage(page));
    }
});

export {expect} from "@playwright/test";