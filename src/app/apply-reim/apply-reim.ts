import { Component, OnInit } from '@angular/core';
import { Expense } from '../reimbursement';
import { Info } from '../info';
import { User } from '../user';

import { RestCalls } from '../restcalls';


@Component({
  selector: 'app-apply-reim',
  standalone: false,
  templateUrl: './apply-reim.html',
  styleUrl: './apply-reim.css',
})
export class ApplyReim implements OnInit{

  constructor(private srv : RestCalls, private infoSrv:Info) {

    }
    
    ngOnInit(){
       this.loggedInUser = this.infoSrv.getUserInfoFromService();

      this.userMsg = "Hi ".concat(this.loggedInUser.userName.toUpperCase()).concat(", Please apply for expense");

       this.newReim.userId = this.loggedInUser.userId;
    }

    newReim: Expense = new Expense();
    msg:string = "";
    loggedInUser:User = new User();
    userMsg :string = "";


    applyReim() {
    	 this.srv.callApplyReimApi(this.newReim).subscribe(resp => {
    	 		this.msg = resp.body;
    	 		this.newReim = new Expense();
          this.newReim.userId = this.loggedInUser.userId;
    	 })	
      
      }

}
