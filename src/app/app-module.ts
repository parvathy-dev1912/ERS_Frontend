import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from "@angular/router";
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Login } from './login/login';
import { Base } from './base/base';
import { EmpHome } from './emp-home/emp-home';
import { MgrHome } from './mgr-home/mgr-home';
import { ApplyReim } from './apply-reim/apply-reim';
import { ViewMyReim } from './view-my-reim/view-my-reim';
import { ResolveReim } from './resolve-reim/resolve-reim';
import { ViewAllReim } from './view-all-reim/view-all-reim';
import { UpdateEmpProfile } from './update-emp-profile/update-emp-profile';
import { LogOut } from './log-out/log-out';
import { RegisterUser } from './register-user/register-user';
import { AppHome } from './app-home/app-home';

const routes: Routes = [
   
   {
       path:'', pathMatch: 'full', redirectTo: 'appHome'
   },
   {
       path:'*', pathMatch: 'full', redirectTo: 'appHome'
   },
   {
       path:'appHome', component: AppHome
   },
   {
       path:'appHome/login', component: Login
   },
   {
       path:'appHome/register', component: RegisterUser
   },
   {
       path:'ersapp', 
       component:Base,
       children: [
        { path: 'empHome', component: EmpHome},
        { path: 'applyReim', component: ApplyReim},
        { path: 'viewMyReim', component: ViewMyReim},
        { path: 'logout', component: LogOut},
        { path: 'mgrHome', component: MgrHome},
        { path: 'resolveReim', component: ResolveReim},
        { path: 'viewAll', component: ViewAllReim},
        { path: 'updateEmp', component: UpdateEmpProfile}
    ]
   }

];

@NgModule({
  declarations: [
    App,
    Login,
    Base,
    EmpHome,
    MgrHome,
    ApplyReim,
    ViewMyReim,
    ResolveReim,
    ViewAllReim,
    UpdateEmpProfile,
    LogOut,
    RegisterUser,
    AppHome
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    RouterModule.forRoot(routes),
    HttpClientModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
