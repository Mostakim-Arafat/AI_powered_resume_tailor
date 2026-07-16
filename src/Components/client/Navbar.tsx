


"use client";

import { useAuth } from "../../hooks/custom"
import Link from "next/link";
import Image from "next/image";
import LOGO from '../../../public/Gemini_Generated_Image_j962kqj962kqj962.png'

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="flex justify-around p-1.5 border-b-2 items-center border-b-amber-200 ">
      <div>
        <Link href="/">
          <Image src={LOGO} alt="LOGO" width={40} height={40} className="rounded-md" />
        </Link>
      </div>

      <div>
        {
          user && <div className="flex gap-2">
           <p> <Link href={'/dashboard/create'}>Create</Link></p>
           <p> <Link href={'/dashboard/manage'}>Manage</Link></p>
           <p> <Link href={'/dashboard/profile'}>Profile</Link></p>
          </div>
        }
      </div>

      <div>

        {user ? (
          <>
            <span>{user.email}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <div className="mr-2">
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </div>
        )}
      </div>



    </nav>
  );
}