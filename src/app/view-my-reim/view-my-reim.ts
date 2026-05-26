import { Component, OnInit } from '@angular/core';
import { RestCalls } from '../restcalls';
import { Expense } from '../reimbursement';

@Component({
  selector: 'app-view-my-reim',
  standalone: false,
  templateUrl: './view-my-reim.html',
  styleUrl: './view-my-reim.css',
})
export class ViewMyReim implements OnInit{

  constructor(private srv:RestCalls){

	}

	ngOnInit(){

		 this.srv.callViewMyReim().subscribe(resp => {
		 	   this.myReims = resp.body;
		 })

	}

	myReims : Expense[] = [];

}
