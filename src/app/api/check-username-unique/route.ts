import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import {z} from "zod";
import { usernameValitdation } from "@/schemas/signUpSchema";

const UsernameQuerySchema=z.object({
    username: usernameValitdation
})

//now i have to write a get method  in which if anybody sends me a username then i can tell him that the username that is sent by him is valid or not

export async function GET(request:Request){


 //connect the db
    await dbConnect();

   //url -> localhost:3000/api/check-user-unique?username=amber?phone=android
    try{
        const {searchParams} = new URL(request.url); //this searchParams contains all the parameters that are present in the query string
        //now from this searchParams i need the username query
        const queryParams={
            username:  searchParams.get("username")
        }
        
    //now we need to validate the user
    const result= UsernameQuerySchema.safeParse(queryParams);
    console.log(result);

    if(!result.success){
         const usernameErrors=z.treeifyError(result.error);
         return Response.json({
            success:false,
            message: usernameErrors
         } ,{status:400});
        }

    const username = result.data.username;

    const existingVerifiedUser=await UserModel.findOne({
        username , 
        isVerified:true
    })
 //if there se no existing verified user with this username then display that the username is unique
   if(!existingVerifiedUser){
    return Response.json({
    success:true , 
    message:"Username is unique"
   } ,{status:200})
   }
   else{
       return Response.json({
       success:false , 
        message:"Username already taken"
      } ,{status:200}); //pay attention to the status code over here, the request is appropriate so we will send 200
    }

      }catch(error){
        console.log("Error checking username" , error);
        return Response.json({
            success:false,
            message:"Error checking username"
        } ,{
            status:500
        })
    }
}
