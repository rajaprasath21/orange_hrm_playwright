import {test as base, expect} from "@playwright/test"
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage"; 
import { DashBoardPage } from "../pages/DashBoardPage";
import { PimPage } from "../pages/PimPage";
import { BuzzPage } from "../pages/BuzzPage";

type fixture={
    loginPage: LoginPage;
    homePage: HomePage;
    dashBoardPage: DashBoardPage;
    pimPage: PimPage;
    buzzPage: BuzzPage;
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
    },
    buzzPage: async({ page },use)=>{
        await use(new BuzzPage(page));
    }
});

//export {expect} from "@playwright/test";
export {expect} ;