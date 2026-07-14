'use client'

import {
    createContext,
    useEffect,
    useState,
} from "react";
import { AuthContextType } from "../types/auth"
import {
    googleLogin,
    loginUser,
    logoutUser,
    registerUser,
} from "../lib/auth_fire";

import {User,onAuthStateChanged} from "firebase/auth"
import { auth } from "@/lib/firebase";

export const AuthContext = createContext<AuthContextType | null>(null)

export default function AuthProvider({ children, }: { children: React.ReactNode }) {

    const [user, setUser] =
        useState<User | null>(null);

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {
        const Logout = onAuthStateChanged(auth,(currentUser) => {
            setUser(currentUser),
            setLoading(false)
        })
        return () => Logout()
    },[])

    const value: AuthContextType = {
        user,
        loading,
        login: loginUser,
        register: registerUser,
        googleSignIn: googleLogin,
        logout: logoutUser,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}