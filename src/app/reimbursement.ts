export class Expense {

    expenseId:number;
    reason:string;
    comments:string;
    amount:number;
    raisedOn:string;
    status:string;
    userId:number;

    constructor(expenseId:number=0, reason:string="", comments:string="", amount:number=0, raisedOn:string="", status:string="", userId:number=0) {
        this.expenseId = expenseId;
        this.reason = reason;
        this.comments = comments;
        this.amount = amount;
        this.raisedOn = raisedOn;
        this.status = status;
        this.userId = userId;
    }

}