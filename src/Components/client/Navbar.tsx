"use client";

import { useAuth } from "../../hooks/custom"
import Link from "next/link";
import Image from "next/image";
import LOGO from '../../../public/Gemini_Generated_Image_j962kqj962kqj962.png'

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="flex flex-col sm:flex-row justify-between items-center px-6 py-4 border-b-2 border-b-amber-200 bg-white gap-4 sm:gap-0 sticky top-0 z-50">
      <div className="flex-shrink-0">
        <Link href="/">
          <Image src={LOGO} alt="LOGO" width={40} height={40} className="rounded-md object-contain" />
        </Link>
      </div>

      <div className="flex items-center">
        {
          user && <div className="flex gap-6 sm:gap-8 text-sm sm:text-base font-medium">
           <p> 
             <Link href={'/dashboard/create'} className="text-gray-600 hover:text-black hover:underline underline-offset-4 transition-all">
               Create
             </Link>
           </p>
           <p> 
             <Link href={'/dashboard/manage'} className="text-gray-600 hover:text-black hover:underline underline-offset-4 transition-all">
               Manage
             </Link>
           </p>
           <p> 
             <Link href={'/dashboard/profile'} className="text-gray-600 hover:text-black hover:underline underline-offset-4 transition-all">
               Profile
             </Link>
           </p>
          </div>
        }
      </div>

      <div className="flex items-center text-sm sm:text-base font-medium">
        {user ? (
          <>
            <button 
              onClick={logout} 
              className="text-gray-600 hover:text-red-600 hover:underline underline-offset-4 transition-all"
            >
              Logout
            </button>
          </>
        ) : (
          <div className="flex gap-6">
            <Link href="/login" className="text-gray-600 hover:text-black hover:underline underline-offset-4 transition-all">
              Login
            </Link>
            <Link href="/register" className="text-gray-600 hover:text-black hover:underline underline-offset-4 transition-all">
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}