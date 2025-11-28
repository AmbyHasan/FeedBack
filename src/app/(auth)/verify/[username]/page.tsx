"use client"
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'sonner';
import { Form, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'; //here we are not using react hook form , here we are using form component from shad cn
import { useForm } from 'react-hook-form';
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod"
import axios from "axios"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button";
import { verifySchema } from '@/schemas/verifySchema';
import { ApiResponse } from '@/types/ApiResponse';
import { AxiosError } from 'axios';


function page() {

    const router=useRouter();
    const params=useParams<{username:string}>(); //we are getting username in the form of parameter
    const form= useForm({
        resolver:zodResolver(verifySchema)

    })

    const onSubmit= async(data: z.infer<typeof verifySchema>)=>{
      try{
       const response=  await axios.post(`/api/verify-code` , {
            username : params.username, //from parameter
            code : data.code //from from data
        })

        toast(response.data.message);
          router.replace("/sign-in");
      } catch(error){
      const  axiosError= error as AxiosError<ApiResponse>;
      const errorMessage=    axiosError.response?.data.message ?? "Error checking username"; //if we can extract the error from axios error respoense then it is fine otherwise we will send our own error
      toast(errorMessage)
        
    }
}
    

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-800">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Verify Your Account {params.username}
          </h1>
          <p className="mb-4"> Enter the verification code sent to your email by Amber Hasan</p>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              name="code"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Verification Code</FormLabel>
                  <Input {...field} />
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">Verify</Button>
          </form>
        </Form>
      </div>
    </div>
  )
}

export default page
