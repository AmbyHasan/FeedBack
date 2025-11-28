import dbConnect from "@/lib/dbConnect"; //data base connection will be used in each and every route becoz nextjs works on edge
import UserModel from "@/model/User";
import bcrypt from "bcryptjs";
import { sendVerficationEmail } from "@/helpers/sendVerficationEmail";

export async function POST(request : Request){
    await dbConnect()

    try{

        const { username , email , password}= await request.json()
    
      //checking if the user exists in our data base and is verified
        const existingUserVerfiedByUsername=await UserModel.findOne({
            username , 
            isVerified:true
        })

        if(existingUserVerfiedByUsername){
             return Response.json({
                success:false,
                message:"The user is already verified"
             } , {status:400})
        }

        //checking the existence of user by email
        const existingUserByEmail=await UserModel.findOne({
            email
        })
        //verify code
        const verifyCode=Math.floor(10000 + Math.random() * 900000).toString()

        if(existingUserByEmail){
             return Response.json({
                success:false ,
                message:"User with this email already exists"
             } ,{status : 400})
        }else{
            //the user has arrived for the first time
            //so register this user
            const hashedPassword= await bcrypt.hash(password , 10);
            const expiryDate=new Date();
            expiryDate.setHours(expiryDate.getHours()+1)

           const newUser=  new UserModel({
                    username ,
                     email ,
                     password :hashedPassword,
                     verifyCode ,
                     verifyCodeExpiry:expiryDate ,
                     isVerified:false,
                     isAcceptingMessage:true,
                     messages:[]
            })
            //save the user
            await newUser.save();

            //send verification email
           const emailResponse= await sendVerficationEmail(
                email , 
                username , 
                verifyCode
           )
           if(!emailResponse.success){
            return Response.json({
                success :false,
                message: emailResponse.message

            } , {status : 500})
           }
            console.log("user registered sucessfully");
            
            return Response.json({
                success:true ,
                message:"User registered successfully"
            },{status:200})
           

        }
       

    }catch(error){
        console.error("Error registering user" , error)
        return Response.json({
            success : false ,
            message: "Error registering user !!"
        },
        {    
            status:500

        }
    )
    }
}