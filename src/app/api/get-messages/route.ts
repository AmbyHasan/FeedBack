import { getServerSession } from 'next-auth';
import mongoose from "mongoose";

import dbConnect from '@/lib/dbConnect';
import UserModel from '@/model/User';
import {User} from "next-auth"
import { authOptions } from '../auth/[...nextauth]/option';


//Over here we are trying to fetch all the messages
export async function POST(request :Request){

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
    
    //jab bhi aggregation pipeline likhege to userId user._id krke nhi lenge because it is in string format

    const userId= new mongoose.Types.ObjectId(user._id);
    try{

        const user= await UserModel.aggregate([
            {$match :{ id:userId}} ,
            {$unwind : '$messages'} , //here i am unwinding the array of messages.. instead of one single document containing the array of messages multiple documents will be formed with the id's of the user
            {$sort :{'messages.createdAt':-1}} ,
            {$group :{_id : '$_id' , messages:{$push: "messages" }}} //all messages have now been grouped on the basis of id(all messages belonged to same id) , sorted and pushed together
        ])
       
        if(!user || user.length==0){
            return Response.json({
                success:false , 
                message : "User not found"
            } , {status : 404} );
        }

        return Response.json(
            {
                successs:true ,
                messages: user[0].messages //first object jo mil rha hai usme se messages nikal ke dedo
            } , {status : 200}
        )
    }catch(err){
         return Response.json({
            success:false , 
            message : "Error getting messages"
         } , {status:500});
    }

}

