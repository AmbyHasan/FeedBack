'use client'; //it states that this component must run in the browser and not the server

import { zodResolver } from "@hookform/resolvers/zod"
import {   useForm } from "react-hook-form"
import { Form, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

import * as z from "zod"
import Link from "next/link";
import { useState , useEffect } from "react"
import {useDebounceCallback} from "usehooks-ts"
import { signUpSchema } from "@/schemas/signUpSchema"
import axios from "axios"
import { ApiResponse } from "@/types/ApiResponse";
import { AxiosError } from "axios";
import { toast } from "sonner"
import { Input } from "@/components/ui/input"
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";



const page = () => {
  const [username , setUsername]=useState(""); //for username
  const [usernameMessage , setUsernameMessage]=useState(""); //for errors or message sent by the backend request
  const [isCheckingUsername , setIsCheckingUsername]=useState(false); //loading state

  const[isSubmitting, setIsSubmitting]=useState(false);
  //for sending the username wherever we want
  const debounced= useDebounceCallback(setUsername, 500); //username will be sent after 300 miliseconds
  const router= useRouter()

   //zod implementation
 const form=useForm({ //this thing is coming form react hook form
    resolver:zodResolver(signUpSchema) ,
    defaultValues:{
      username:"",
      email:"",
      password:"" ,

    }
   })
   //here we are sending our debounced username to the backend and checking if that username is available or not
  useEffect(()=>{
    const checkUsernameUnique= async ()=>{
      if(username){ //debounce will delay the value setting part of username 
          setIsCheckingUsername(true); //loading state
          setUsernameMessage(""); //setting the errors to be empty

          try{
            const response=   await axios.get(`/api/check-username-unique?username=${username}`);
            setUsernameMessage(response.data.message);
          }catch(error){
            const  axiosError= error as AxiosError<ApiResponse>;
        
            const errorMessage=axiosError.response?.data.message ?? "Error checking username"; //if we can extract the error from axios error respoense then it is fine otherwise we will send our own error
            toast(errorMessage);
          }finally{
             setIsCheckingUsername(false);
          }
      }
    }
    checkUsernameUnique();

  } ,  [username]);

  //on form submission we will send the form data to the backend
  const onSubmit= async(data : z.infer<typeof signUpSchema>)=>{
        setIsSubmitting(true);
        try{
         const response=  await axios.post<ApiResponse>("/api/sign-up" , data);
         console.log(response.data.message);
         toast(response.data.message);
         router.replace(`/verify/${username}`); //after signing up the user will be directed to this page where he will make the verify code request to the backend
         setIsSubmitting(false);
        }catch(error){
           console.error("Error in signing up the user" ,error);
           const axiosError= error as AxiosError<ApiResponse>;
           let errorMessage = axiosError.response?.data.message;
           toast(errorMessage);
            setIsSubmitting(false);

        
        }
  }

  return (
      <div className="flex justify-center items-center min-h-screen bg-gray-800">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md text-gray-900">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6 text-gray-900">
            Join True Feedback
          </h1>
          <p className="mb-4 text-gray-700">Sign up to start your anonymous adventure with <span className="font-bold"> Amber Hasan</span></p>
        </div>
          <Form {...form }>
            <form  onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
              name="username"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-900">Username</FormLabel>
                  <Input placeholder="Enter your username" className="text-gray-900"
                    {...field}
                    onChange={(e) => {
                      field.onChange(e);
                      debounced(e.target.value);
                    }}
                  />
                  {isCheckingUsername && <Loader2 className="animate-spin text-gray-900" />}
                  {!isCheckingUsername && usernameMessage && (
                    <p
                      className={`text-sm ${
                        usernameMessage === 'Username is unique'
                          ? 'text-green-500'
                          : 'text-red-500'
                      }`}
                    >
                      {usernameMessage}
                    </p>
                  )}
                  <FormMessage/>
                </FormItem>
              )}
            />
              <FormField
              name="email"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-900">Email</FormLabel>
                  <Input {...field} name="email" placeholder="Enter your email" className="text-gray-900"/>
                  <p className=' text-gray-600 text-sm'>We will send you a verification code</p>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="password"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-900">Password</FormLabel>
                  <Input type="password" {...field} name="password" placeholder="Enter your password" className="text-gray-900"/>
                  <FormMessage />
                </FormItem>
              )}
            />

              <Button type="submit" className='w-full' disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Please wait
                </>
              ) : (
                'Sign Up'
              )}
            </Button>

            <div className="mt-6 space-y-4">
  <Button
    type="button"
    variant="outline"
    className="w-full"
    onClick={() => signIn("google", { callbackUrl: "/" })}
  >
    Continue with Google
  </Button>

  <Button
    type="button"
    variant="outline"
    className="w-full"
    onClick={() => signIn("github", { callbackUrl: "/" })}
  >
    Continue with GitHub
  </Button>
</div>

            </form>
            </Form>


          <div className="text-center mt-4">
          <p className="text-gray-700">
            Already a member?{' '}
            <Link href="/sign-in" className="text-blue-600 hover:text-blue-800">
              Sign in
            </Link>
          </p>
        </div>


        </div>
        </div>
  )
}

export default page


