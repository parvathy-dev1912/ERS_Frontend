import { Component, OnInit } from '@angular/core';
import { Info } from '../info';
import { RestCalls } from '../restcalls';
import { User } from '../user';

@Component({
  selector: 'app-update-emp-profile',
  standalone: false,
  templateUrl: './update-emp-profile.html',
  styleUrl: './update-emp-profile.css',
})
export class UpdateEmpProfile implements OnInit {

  constructor(private srv:RestCalls,  private infoSrv:Info){

	}

    ngOnInit(){
        this.loggedInUser = this.infoSrv.getUserInfoFromService();
    	this.srv.loadUsersUnderManager(this.loggedInUser.userId).subscribe(resp => {
    		this.users = resp.body;
    		//this.empNames.unshift("");
    	})
    }

    loggedInUser:User = new User();
    users:User[] = [];

    selectedEmp:User = new User();
    updateMsg : string = "";

   
    updateEmp(){
        this.srv.updateEmpInfo(this.selectedEmp).subscribe(resp => {
        	  this.updateMsg = resp.body;
        	  this.selectedEmp = new User();
        })
    }

}
