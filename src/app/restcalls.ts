import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { User } from './user';
import { Expense } from './reimbursement';
import {Info} from './info';


@Injectable({
  providedIn: 'root',
})
export class RestCalls {
  
  constructor(private httpVar:HttpClient, private infoSrv:Info) { }

  baseApi:string = "http://localhost:8080/ers/";
  httpOptions:Object = {
                              headers: new HttpHeaders({
                                'Content-Type':  'application/json',
                                'Accept':'*/*'
                              })
                            };
  validateUser(user:User):Observable<any> {
   
     var validateRestApi = this.baseApi.concat("user/validate");
  	 return this.httpVar.post(validateRestApi, user, this.httpOptions);
  }

  callApplyReimApi(reim:Expense):Observable<any>{
      var applyReimApi = this.baseApi.concat("expense/");
      return this.httpVar.post(applyReimApi, reim, this.httpOptions);
  }

  callViewMyReim():Observable<any>{
     var viewReimApi = this.baseApi.concat("expense/myexpenses/"+this.infoSrv.getUserInfoFromService().userId);
     return this.httpVar.get(viewReimApi);
  }

  callViewReimOfMgr(mgrId:number):Observable<any> {
    var viewReimMgrApi = this.baseApi.concat("expense/all/"+mgrId);
    return this.httpVar.get(viewReimMgrApi)
  }

   updateReimsInSrv(reims:Expense[]):Observable<any> {
     var updateReimApi = this.baseApi.concat("expense/");
     return this.httpVar.put(updateReimApi, reims, this.httpOptions);
  }

  fetchEmpNames():Observable<any> {
     var getEmpNamesApi = this.baseApi.concat("user/getEmpNames");
     return this.httpVar.get(getEmpNamesApi);
  }

  fetchEmpInfo(userName:string):Observable<any> {
     var getEmpInfoApi = this.baseApi.concat("user/getEmp/"+userName);
     return this.httpVar.get(getEmpInfoApi);
  }

  updateEmpInfo(user:User):Observable<any> {
     var updateEmpApi = this.baseApi.concat("user/modify");
     return this.httpVar.put(updateEmpApi, user, this.httpOptions);
  }

  loadUsersUnderManager(mgrId:number):Observable<any> {
     var loadUsersApi = this.baseApi.concat("user/all/"+mgrId);
     return this.httpVar.get(loadUsersApi);
  }

  loadManagerNames():Observable<any> {
     var loadMgrNamesApi = this.baseApi.concat("user/allManagers/");
     return this.httpVar.get(loadMgrNamesApi);
  }

  registerNewUser(user:User):Observable<any> {
      var registerUserApi = this.baseApi.concat("user/");
      return this.httpVar.post(registerUserApi, user, this.httpOptions);
  }
  
}
