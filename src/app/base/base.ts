import { Component, OnInit } from '@angular/core';
import { Info } from '../info';
import { User } from '../user';
import { Router }  from '@angular/router';

@Component({
  selector: 'app-base',
  standalone: false,
  templateUrl: './base.html',
  styleUrl: './base.css',
})
export class Base implements OnInit {

  constructor(private infoSrv:Info, private routerVar:Router){

	}

	ngOnInit() {
		this.loggedInUser = this.infoSrv.getUserInfoFromService();
		this.userRole = this.loggedInUser.role;
		
	}

	loggedInUser:User = new User();
	userRole:string = "";
	

	logOut() {
		this.routerVar.navigate(['/login']);
	}

}
