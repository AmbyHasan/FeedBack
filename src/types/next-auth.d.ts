import "next-auth";
import { DefaultSession } from "next-auth";
//we are using the file for modifying the types of the modules present in next auth

//i am trying to manipulate the type of the "user" which is present in next-aiht 
declare  module "next-auth"{
    interface User{
        _id?:string,
        isVerified? : boolean, 
        isAcceptingMessages?:boolean ,
        username?:string 


    }
    interface Session{
        user:{
            _id?: string  ,
             isVerified? : boolean, 
             isAcceptingMessages?:boolean ,
            username?:string
        } & DefaultSession["user"]
    }

    interface JWT{
        _id?:string,
        isVerified? : boolean, 
        isAcceptingMessages?:boolean ,
        username?:string 
    }
}