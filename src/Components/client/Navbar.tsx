


"use client";

import { useAuth } from "../../hooks/custom"
import Link from "next/link";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav>
      <Link href="/">Home</Link>

      {user ? (
        <>
          <span>{user.email}</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
        </>
      )}
    </nav>
  );
}