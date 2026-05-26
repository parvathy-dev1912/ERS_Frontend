import { Component, OnInit } from '@angular/core';
import { RestCalls } from '../restcalls';
import { Info } from '../info';
import { Expense } from '../reimbursement';
import { User } from '../user';

@Component({
  selector: 'app-view-all-reim',
  standalone: false,
  templateUrl: './view-all-reim.html',
  styleUrl: './view-all-reim.css',
})
export class ViewAllReim implements OnInit {

  constructor(private srv:RestCalls, private infoSrv:Info) {

    }

    ngOnInit() {
        this.loggedInUser = this.infoSrv.getUserInfoFromService();
        this.srv.callViewReimOfMgr(this.loggedInUser.userId).subscribe(resp => {
             this.viewAllReimsOfMgr =  resp.body;
        })
    }

    viewAllReimsOfMgr:Expense[] = [];
    loggedInUser:User = new User();


}
