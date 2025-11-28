import {resend} from "@/lib/resend";
import VerificationEmail from "emails/VerficationEmail";
import { ApiResponse } from "@/types/ApiResponse";



export async function sendVerficationEmail(
      email:string  ,
      username: string , 
      verifyCode:string  ,//otp
):Promise<ApiResponse>{ //this function will return a promise of type ApiResponse
    try{
       await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: email,
      subject: 'Mystery Message | Verification Code | By Amber Hasan',
      react: VerificationEmail({ username, otp: verifyCode }), //react component 
    });

        return {success:true , message : "Verfication email sent successfully"}
    }catch(emailError){
        console.log("Error sending verification email" ,emailError );
        return {success:false , message:"Failed to send verification email"}

    }
}



