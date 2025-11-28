"use client" //this provider is basically a client component that is why we are using this line
import { SessionProvider } from "next-auth/react"

export default function AuthProvider({
children ,

}:{children : React.ReactNode}) { 
  return (
    <SessionProvider >
      {children}
    </SessionProvider>
  )
}