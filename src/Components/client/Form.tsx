'use client'

import React, { useState } from 'react'
// import {useCreateUserWithEmailAndPassword, useSignInWithEmailAndPassword} from "react-firebase-hooks/auth"
import {auth} from "../../lib/firebase"
import { createUserWithEmailAndPassword,signInWithEmailAndPassword,updateProfile} from 'firebase/auth'
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldSet,
} from '../ui/field'
import { Input } from "../ui/input"
import { Button } from '../ui/button'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/custom'

interface FormProps {
    type: 'login' | 'register' | 'profile'
}

const Form = ({ type }: FormProps) => {
    // const router = useRouter()
     const { login, googleSignIn } = useAuth();
    // const [createUser] = useCreateUserWithEmailAndPassword(auth)
    // const [loginUser] = useSignInWithEmailAndPassword(auth)
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const {user} = useAuth()

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        console.log('Login Payload:', { username, password })
        try{
           const res = await signInWithEmailAndPassword(auth,email,password)
            console.log(res)
            // router.push('/')
        }
        catch(e){
            console.error(e)
        }
    }

    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
       
        console.log('Registration Payload:', { username, email, password })
        try{
            const userInfos = await createUserWithEmailAndPassword(auth,email,password)
            const users = userInfos.user
            await updateProfile(users,{
                displayName : username,
            })
            alert('user Registered')
        }
        catch(e){
            console.error(e)
        }

    }

    // const handleProfile = async(e:React.FormEvent<HTMLFormElement>) => {
    //     e.preventDefault()
    //     try{
    //         await updateProfile(user,{
                
    //         })
    //     }catch(e){
    //         console.error(e)
    //     }
    // }

      if (type === 'register') {
        return (
            <div>
                <form onSubmit={handleRegister}>
                    <FieldSet className="w-full max-w-xs">
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="username">Username</FieldLabel>
                                <Input
                                    id="username"
                                    type="text"
                                    placeholder="Max Leiter"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                />
                                <FieldDescription>
                                    Choose a unique username for your account.
                                </FieldDescription>
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="email">Email</FieldLabel>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="abc@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <FieldDescription>
                                    Input an email address.
                                </FieldDescription>
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="password">Password</FieldLabel>
                                <FieldDescription>
                                    Must be at least 8 characters long.
                                </FieldDescription>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </Field>
                        </FieldGroup>
                    </FieldSet>
                    <Button type='submit' className="mt-4 w-full">Register</Button>
                </form>
            </div>
        )
    }
      if (type === 'profile') {
        return (
            <div>
                {/* <form onSubmit={handleProfile}>
                    <FieldSet className="w-full max-w-xs">
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="username">Username</FieldLabel>
                                <Input
                                    id="username"
                                    type="text"
                                    placeholder="Max Leiter"
                                    // value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                />
                                <FieldDescription>
                                    Choose a unique username for your account.
                                </FieldDescription>
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="password">Password</FieldLabel>
                                <FieldDescription>
                                    Must be at least 8 characters long.
                                </FieldDescription>
                                <Input
                                    id="password"
                                    type="password"
                                    defaultValue={}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="password">Image</FieldLabel>
                                <FieldDescription>
                                  Upload a image
                                </FieldDescription>
                                <Input
                                    id="img"
                                    type="file"
                                    
                                    // onChange={(e) => setPassword(e.target.value)}
                                />
                            </Field>
                        </FieldGroup>
                    </FieldSet>
                    <Button type='submit' className="mt-4 w-full">Register</Button>
                </form> */}
                <h1>Building..............</h1>
            </div>
        )
    }

    if (type === 'login') {
        return (
            <div>
                <form onSubmit={handleLogin}>
                    <FieldSet className="w-full max-w-xs">
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="email">Email</FieldLabel>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="abc@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <FieldDescription>
                                    Input an email address.
                                </FieldDescription>
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="password">Password</FieldLabel>
                                <FieldDescription>
                                    Enter your account password.
                                </FieldDescription>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </Field>
                        </FieldGroup>
                    </FieldSet>
                    <Button type='submit' className="mt-4 w-full">Login</Button>
                </form>
            </div>
        )
    }

    return null
}

export default Form