import  mongoose ,{Schema , Document} from "mongoose";
//document is being imported as we are using java script


//These schemas as for mongoose

//message schema
export interface Message extends Document{
    content :string ;
    createdAt:Date;
}

const MessageSchema : Schema<Message>= new Schema({
        content:{
             type:String  ,
             required:true
        },
        createdAt:{
            type:Date ,
            required:true,
            default : Date.now
        }
})


//user schema interface
export interface User extends Document{
     username:string ;
     email :string ;
     password: string;
     verifyCode:string;
     verifyCodeExpiry:Date;
     isVerified:boolean
     isAcceptingMessage:boolean;
     messages:Message[];
 
    
}

//User schema
const UserSchema : Schema<User>= new Schema({
    username:{
        type:String ,
        unique:true,
        trim:true,
        required:[true , "Username is required"] ,
    },

    email:{
        type:String , 
        required:[true , "Email is required"] ,
        unique:true ,
        match:[ /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/ , "Please enter a valid email"]

    },

    password:{
        type:String ,
        required:[true ,"Password is required"]
    } ,
    verifyCode: {
        type:String ,
        required:[true ,"Verify Code is required"]
    } ,
    verifyCodeExpiry:{
        type:Date ,
        required:[true , "Verify Code expiry is required"]
    } ,
    isVerified:{
        type:Boolean ,
        default : false, //no one is verified by default
    } ,
    isAcceptingMessage:{
        type:Boolean , 
        default :true,
    } ,
    messages : [MessageSchema]

})

//next js ko ye nhi pata hota ki ye meri application first time run ho rhi hai ya pehle se boot up hochuki hai
//isiliye while creating UserModel we will first check ki kya ye pehle se bana hua hai  ?? otherwise bana do 

const UserModel = (mongoose.models.User as mongoose.Model<User>) || (mongoose.model<User>("User", UserSchema));
const MessageModel=(mongoose.models.User as mongoose.Model<Message>) ||(mongoose.model<Message>("Message" ,MessageSchema));

//here above in the first paranthesis we are checking either the User model is already created in db 
export default UserModel;
export { MessageModel}
