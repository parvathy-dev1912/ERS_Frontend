import { Component } from '@angular/core';
import { User } from '../user';

import { Router }  from '@angular/router';
import { Info } from '../info';
import { RestCalls } from '../restcalls';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  constructor(
    private srv:RestCalls, 
    private routerVar:Router,
    private infSrv:Info){

   }

   user:User = new User();
   msg : string = '';


   login() {
   	    this.srv.validateUser(this.user).subscribe(resp => {
   	    		if(resp.body == null) {
   	    			this.routerVar.navigate(['/login']);
   	    			this.msg = "INVALID CREDENTIALS";
   	    		}else{
   	    		   this.user = resp.body;
   	    		   this.infSrv.setUserInfoToService(this.user);
   	    		   this.routerVar.navigate(['/ersapp']);
   	    		}
   	    });
   }

}
