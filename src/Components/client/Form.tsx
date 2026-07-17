'use client'

import React, { useState } from 'react'
import { auth } from "../../lib/firebase"
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth'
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
    const router = useRouter()
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        console.log('Login Payload:', { username, password })
        try {
            const res = await signInWithEmailAndPassword(auth, email, password)
            console.log(res)
            router.push('/dashboard')
        }
        catch (e) {
            console.error(e)
        }
    }
    const autoLogin = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        try {
            const res = await signInWithEmailAndPassword(auth, "loco@gmail.com", "12345678")
            console.log(res)
            router.push('/dashboard')
        }
        catch (e) {
            console.error(e)
        }
    }



    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        console.log('Registration Payload:', { username, email, password })
        try {
            const userInfos = await createUserWithEmailAndPassword(auth, email, password)
            const users = userInfos.user
            await updateProfile(users, {
                displayName: username,
            })
            alert('user Registered')
            router.push('/login')
        }
        catch (e) {
            console.error(e)
        }
    }

    if (type === 'register') {
        return (
            <div className="flex justify-center items-center min-h-[80vh] px-4 bg-gray-50/50 my-4">
                <div className="w-full max-w-md p-8 bg-white border border-gray-200 shadow-sm rounded-xl">
                    <div className="mb-6 text-center">
                        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Create an account</h2>
                        <p className="text-sm text-gray-500 mt-1">Get started by entering your details</p>
                    </div>
                    <form onSubmit={handleRegister} className="space-y-4">
                        <FieldSet className="w-full">
                            <FieldGroup className="space-y-4">
                                <Field className="flex flex-col gap-1.5">
                                    <FieldLabel htmlFor="username" className="text-sm font-semibold text-gray-700">Username</FieldLabel>
                                    <Input
                                        id="username"
                                        type="text"
                                        placeholder="Max Leiter"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black text-sm transition-all"
                                    />
                                    <FieldDescription className="text-xs text-gray-400">
                                        Choose a unique username for your account.
                                    </FieldDescription>
                                </Field>
                                <Field className="flex flex-col gap-1.5">
                                    <FieldLabel htmlFor="email" className="text-sm font-semibold text-gray-700">Email</FieldLabel>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="abc@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black text-sm transition-all"
                                    />
                                    <FieldDescription className="text-xs text-gray-400">
                                        Input an email address.
                                    </FieldDescription>
                                </Field>
                                <Field className="flex flex-col gap-1.5">
                                    <FieldLabel htmlFor="password" className="text-sm font-semibold text-gray-700">Password</FieldLabel>
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black text-sm transition-all"
                                    />
                                    <FieldDescription className="text-xs text-gray-400">
                                        Must be at least 8 characters long.
                                    </FieldDescription>
                                </Field>
                            </FieldGroup>
                        </FieldSet>
                        <Button type='submit' className="mt-6 w-full py-2.5 bg-black hover:bg-gray-800 text-white font-medium rounded-lg text-sm shadow transition-colors duration-200">
                            Register
                        </Button>
                    </form>
                </div>
            </div>
        )
    }

    if (type === 'profile') {
        return (
            <div className="flex justify-center items-center min-h-[80vh] px-4 bg-gray-50/50">
                <div className="w-full max-w-md p-8 bg-white border border-gray-200 shadow-sm rounded-xl text-center">
                    <h1 className="text-xl font-semibold text-gray-700 animate-pulse">Building..............</h1>
                </div>
            </div>
        )
    }

    if (type === 'login') {
        return (
            <div className="flex justify-center items-center min-h-[80vh] px-4 bg-gray-50/50">
                <div className="w-full max-w-md p-8 bg-white border border-gray-200 shadow-sm rounded-xl">
                    <div className="mb-6 text-center">
                        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Welcome back</h2>
                        <p className="text-sm text-gray-500 mt-1">Please enter your details to sign in</p>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <FieldSet className="w-full">
                            <FieldGroup className="space-y-4">
                                <Field className="flex flex-col gap-1.5">
                                    <FieldLabel htmlFor="email" className="text-sm font-semibold text-gray-700">Email</FieldLabel>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="abc@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black text-sm transition-all"
                                    />
                                    <FieldDescription className="text-xs text-gray-400">
                                        Input an email address.
                                    </FieldDescription>
                                </Field>
                                <Field className="flex flex-col gap-1.5">
                                    <FieldLabel htmlFor="password" className="text-sm font-semibold text-gray-700">Password</FieldLabel>
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black text-sm transition-all"
                                    />
                                    <FieldDescription className="text-xs text-gray-400">
                                        Enter your account password.
                                    </FieldDescription>
                                </Field>
                            </FieldGroup>
                        </FieldSet>
                        <Button type='submit' className="mt-6 w-full py-2.5 bg-black hover:bg-gray-800 text-white font-medium rounded-lg text-sm shadow transition-colors duration-200">
                            Login
                        </Button>
                        <Button type='button' onClick={autoLogin} className="w-full py-2.5 bg-gray-200 hover:bg-gray-300 text-black font-medium rounded-lg text-sm transition-colors duration-200">
                            Demo_Login
                        </Button>
                    </form>
                </div>
            </div>
        )
    }

    return null
}

export default Form