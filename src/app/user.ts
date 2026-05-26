export class User {

    userId:number;
    userName:string;
    pwd:string;    
    fName:string;
    lName:string;
    role:string;
    email:string;
    mgrId:number;

    constructor(userId:number=0, userName:string="", pwd:string="",
         fName:string="", lName:string="", role:string="", email:string="", mgrId:number=0) {
        this.userId = userId;
        this.userName = userName;
        this.pwd = pwd;
        this.role = role;
        this.fName = fName;
        this.lName = lName;
        this.email = email;
        this.mgrId = mgrId;
    }

}
