import {z} from "zod";

export const messageSchema=z.object({
    content:z.string()
    .min(10  ,{message:"Content must atleast be of 10 characters"})
    .max(300  , {message:"Content cannot exceed 300 characters"}) ,

});