import {z} from "zod"

export const usernameValitdation  = z.string().min(2 , "Username must beatleast two characters").max(20  ,"Username cant be have greater than 20 characters")
                                  .regex( /^[a-zA-Z0-9_]+$/
, "Username must not contain special characters");


export const signUpSchema =z.object({
    username:usernameValitdation,
    email: z.email({message:"Invalid email address"}) ,
    password : z.string().min(6 ,{message : "Password must be atleast 6 characters"})
})