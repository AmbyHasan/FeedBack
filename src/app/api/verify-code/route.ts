import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";

export async function POST(request :  Request){

    await dbConnect();

    try{

        const { username , code} =await request.json();

        const  user=  await UserModel.findOne({
            username: username
        })

        if(!user) {
            return Response.json({
                success:false ,
                message: "User with this username does not exists"
            })
        }

        const isCodeValid = user.verifyCode===code;
        const isCodeNotExpired = new Date(user.verifyCodeExpiry) > new Date();
        if(!isCodeValid){
             
            return Response.json({
                success:false , 
                message:"Invalid verification code"
            } ,{status:400});
        
        }


        if(!isCodeNotExpired){
              
            return Response.json({
                success:false , 
                message:"Verification code expired , Please sign up again to get new verification code",
            } ,{status:400});
        }

        if(isCodeValid && isCodeNotExpired){
            user.isVerified=true;
            await user.save();
           return Response.json({
            success:true  ,
            message: "User verified successfully"
           })

        }


    }catch(error){
        console.log("Error  verifying user" , error);
        return Response.json(
            {
                success:false ,
                message:"Error verifying user"
            } ,{status:500}
        )
    }

}