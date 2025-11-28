import {z} from "zod";


//here we are simply checking that the user is accepting the messages or not

export const AcceptMessageSchema=z.object({
    acceptMessages:z.boolean() ,
});