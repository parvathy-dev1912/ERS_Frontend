import { Component, OnInit } from '@angular/core';
import { RestCalls } from '../restcalls';
import { Router } from '@angular/router';
import { User } from '../user';

@Component({
  selector: 'app-register-user',
  standalone: false,
  templateUrl: './register-user.html',
  styleUrl: './register-user.css',
})
export class RegisterUser implements OnInit {

  constructor(private rest: RestCalls, private routerVar: Router) { }

  ngOnInit(): void {
     this.rest.loadManagerNames().subscribe(data => {
        this.managers = data.body;
     });
  }

  newUser: User = new User();
  managers:User[] = []; 

  roles: string[] = ['employee', 'manager'];

  registerUser() {
     console.log(this.newUser);
     this.rest.registerNewUser(this.newUser).subscribe(data => {
        console.log(data);
        alert("User Registered Successfully with UserID: " + data.body);
        this.newUser = new User();
        this.routerVar.navigate(['/appHome']);
     });    
  }

  navigateHome() {   
       this.routerVar.navigate(['/appHome']);
  }

}
