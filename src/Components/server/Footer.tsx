"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <span className="text-lg font-black tracking-tight">
            RESUME TAILOR
          </span>
          <p className="text-xs text-gray-400 mt-2">
            Dynamic, AI-powered document mapping for fast-moving applicants.
          </p>
        </div>
        <div className="flex flex-wrap gap-8 text-sm font-medium">
          <Link href="/dashboard/create" className="text-gray-300 hover:text-white transition-colors">
            Create
          </Link>
          <Link href="/dashboard/manage" className="text-gray-300 hover:text-white transition-colors">
            Manage
          </Link>
          <Link href="/dashboard/profile" className="text-gray-300 hover:text-white transition-colors">
            Profile
          </Link>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-gray-900 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Resume Tailor. All rights reserved.
      </div>
    </footer>
  );
}