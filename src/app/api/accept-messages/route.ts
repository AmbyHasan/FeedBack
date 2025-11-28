import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/option";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { User } from "next-auth"; //this is not that user which have been injected in the sessions by us

//for updating the accept messages variable
export async function POST(request : Request){
  await dbConnect();
  
  //now i want to get the user who is currently logged in

  const session = await getServerSession(authOptions);
 const user = session?.user as User;

if(!session || !session.user){
    return Response.json({
        success:false ,
        message: "Not authenticated"

    } ,{status:401});
}

const userId= user._id;
//the front end will tell me that the user is accepting messages or nor
const {acceptMessages}= await request.json();

try{
    const updatedUser=await UserModel.findByIdAndUpdate(
        userId , 
        {isAcceptingMessage :acceptMessages},
        {new:true} //it will return updated value in response to us
    )

    if(!updatedUser){
        return Response.json({
            success:false ,
            message:"Failed to update user status to accept messages"
        } ,{status:401});
    }

    return Response.json({
        success:true ,
        message:"Message acceptance status updated successfully"
    } , {status : 200});
 
}catch(error){
    console.log("Failed to update user status to accept messages");
    return Response.json({
        success:false ,
        message:"Failed to update user status to accept messages"
  } ,{status:500});
}

}

//for fetching the status of is accepting messages
export async function GET(request : Request){
     await dbConnect();
  
  //now i want to get the user who is currently logged in

  const session = await getServerSession(authOptions);
 const user = session?.user as User;

if(!session || !session.user){
    return Response.json({
        success:false ,
        message: "Not authenticated"

    } ,{status:401});
}

const userId= user._id;

try{

//now simply find the user with this user id
const foundUser=await UserModel.findById(userId);
if(!foundUser){
    return Response.json({
        success: false , 
        message: "User not found"
    } ,{status:404});
}


return Response.json({
    success:true , 
    isAcceptingMessage:foundUser.isAcceptingMessage
} ,{status:200} )

}catch(error){


     console.log("Failed to get message acceptance error");
    return Response.json({
        success:false ,
        message:"Failed to get message acceptance error"

  } ,{status:500});

}

}

