import { Component, OnInit } from '@angular/core';
import { RestCalls } from '../restcalls';
import { Info } from '../info';
import { Expense } from '../reimbursement';
import { User } from '../user';

@Component({
  selector: 'app-resolve-reim',
  standalone: false,
  templateUrl: './resolve-reim.html',
  styleUrl: './resolve-reim.css',
})
export class ResolveReim implements OnInit {

  constructor(private srv : RestCalls, private infoSrv:Info) {

     }

     ngOnInit() {
        this.loggedInUser = this.infoSrv.getUserInfoFromService();
        this.srv.callViewReimOfMgr(this.loggedInUser.userId).subscribe(resp => {
             this.temp =  resp.body;
             for(var r of this.temp){
                 if(r.status == "PENDING"){
                     this.allReimsOfMgr.push(r);
                 }
             }

             if(this.allReimsOfMgr.length == 0){
                 this.updateMsg = "No pending reimbursements to resolve.";
             }
        })
    }

    temp:Expense[] = [];
    allReimsOfMgr:Expense[] = [];
    actions:string[] = ["PENDING", "ACCEPT", "DENY"];
    loggedInUser:User = new User();

    selectedReims:Expense[] = [];

     isDisabled:boolean = true;

    enableBtn(reim:Expense){
        this.isDisabled = false;
        this.selectedReims.push(reim);
     }

     updateMsg:string = "";

     updateReims() {
     	 this.srv.updateReimsInSrv(this.selectedReims).subscribe(resp => {
     	 		 this.updateMsg = resp.body;
     	 })
     }



}
