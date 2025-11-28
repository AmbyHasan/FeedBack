'use client';

import { zodResolver } from "@hookform/resolvers/zod"
import {   useForm } from "react-hook-form"
import { Form, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import * as z from "zod"
import Link from "next/link";
import { useState , useEffect } from "react"
import { toast } from "sonner"
import { Input } from "@/components/ui/input"
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { signInSchema } from "@/schemas/signInSchema";
import { signIn } from "next-auth/react";


const page = () => {
 
 
  const router=useRouter();
  //for sending the username wherever we want

   //zod implementation
 const form=useForm({ //this thing is coming form react hook form
    resolver:zodResolver(signInSchema) ,
    defaultValues:{
      identifier:"",
      password:"" ,

    }
   })


  //on form submission we will send the form data to the backend
  const onSubmit= async(data : z.infer<typeof signInSchema>)=>{

   const result=  await signIn("credentials" , {
        redirect:false,
        identifier: data.identifier ,
        password: data.password
     })
    if(result?.error){
        toast("Login failed");
    }
    //we get sign in url after successful login
    if(result?.url) router.replace('/dashboard');  
  }

  return (
      <div className="flex justify-center items-center min-h-screen bg-gray-800">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md text-gray-900">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6 text-gray-900">
            Join True Feedback
          </h1>
          <p className="mb-4 text-gray-700">Sign In to start your anonymous adventure with <span className="font-bold"> Amber Hasan</span></p>
        </div>
          <Form {...form }>
            <form  onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
               
              <FormField
              name="identifier"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-900">Email</FormLabel>
                  <Input {...field} name="email" placeholder="Enter your email" className="text-gray-900"/>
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

              <Button type="submit" className='w-full' >
                SignIn
            </Button>
            </form>
            </Form>


          <div className="text-center mt-4">
          <p className="text-gray-700">
            Not a member?{' '}
            <Link href="/sign-up" className="text-blue-600 hover:text-blue-800">
              SignUp
            </Link>
          </p>
        </div>


        </div>
        </div>
  )
}

export default page


