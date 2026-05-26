import { Injectable } from '@angular/core';
import { User } from './user';

@Injectable({
  providedIn: 'root',
})
export class Info {

  constructor() { }

  userInSrv:User = new User();

  setUserInfoToService(usr:User) {
      this.userInSrv = usr;
  }

  getUserInfoFromService():User {
      return this.userInSrv;
  }
  
}
