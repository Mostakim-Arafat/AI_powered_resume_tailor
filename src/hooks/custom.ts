'use client'


import { useContext } from "react"
import { AuthContext } from "@/Provider/AuthProvider"

export const useAuth = () => {
    const context = useContext(AuthContext)

    if(!context){
        throw new Error('I donot know')
    }

    return context
}