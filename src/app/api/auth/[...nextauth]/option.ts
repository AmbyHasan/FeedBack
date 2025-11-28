import {NextAuthOptions} from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import type { JWT } from "next-auth/jwt";

export const authOptions: NextAuthOptions={
   
    providers:[
          //giving the strategies that i want to use for authentication
        CredentialsProvider({

            id: "credentials" ,
            name: "Credentials" ,

            credentials:{
                 identifier :{ label:"Email or Username" , type:"text" } ,
                  password:{ label:"Password" , type:"password"}

            },

            //designing the custom method for authorizing the credentials
            async authorize(credentials:any):Promise<any>{
                await dbConnect();

                try{
                       //find the user in db using the credential ie the username or the email
                     const user = await UserModel.findOne({
                            $or:[
                                {email : credentials.indentifier },
                                {username :credentials.indentifier},
                            ]
                        })

                        if(!user){
                            throw new Error("No user found with this email");

                        }
                        if(!user.isVerified){
                            throw new Error("Please verify your account before login!")
                        }
                        //now the user which we have is verified and does exists in our database
                        //decode the users password

                        const isPasswordCorrect=  await bcrypt.compare(credentials.password , user.password);

                        if(isPasswordCorrect) return user; //this user will go into the jwt present in the callbacks part
                        else {
                            throw new Error("Incorrect password")  ;
                        }
                    
                }catch(err:any){
                  throw new Error(err);


                }}})
    ] ,

    callbacks:{
       //user se jo bhi info mili wo token me shift krdi
        async jwt({token ,user}: {token: JWT, user: any}){

            //my strategy is to inculcate as much data as i can in the TOKEN so that i have to minimize the db queries i.e whatever i want to have i can fethc it directly from the jwt payload4

             if(user){
                token._id=user._id?.toString();
                token.isVerified=user.isVerified;
                token.isAcceptingMessages=user.isAcceptingMessages; }
            return token;
        },
        //token se jo bhi info mili wo session me shift krdi
         async session({session  ,token}: {session: any, token: JWT}){

            if(token){
                session.user._id=token._id;
                session.user.isVerified=token.isVerified;
                session.user.isAcceptingMessages=token.isAcceptingMessages;
                session.user.username=token.username;
            }
            return session
        }
    } ,
 
    pages:{
           signIn: "/sign-in"
    } ,
    session:{
        strategy:"jwt" ,//bearer strategy jiske pass bhi token hai bas wahi login hai
    } ,
    secret:  process.env.NEXTAUTH_SECRET,
}

