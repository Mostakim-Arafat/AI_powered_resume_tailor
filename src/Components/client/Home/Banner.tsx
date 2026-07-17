"use client";

import React from "react";
import Link from "next/link";

export default function Banner() {
  return (
    <section className="bg-amber-50 py-20 px-6 text-center border-b border-amber-100">
      <div className="max-w-4xl mx-auto space-y-6">
        <span className="inline-block bg-amber-200 text-black text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider">
          AI Powered Platform
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-black tracking-tight leading-none">
          Tailor Your Resume to Any Job in Seconds
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
          Upload your resume and the target job description to dynamically align your skills, experience, and keywords using advanced AI optimization.
        </p>
        <div className="pt-4">
          <Link
            href="/dashboard/create"
            className="inline-block bg-black hover:bg-gray-900 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
          >
            Get Started Free
          </Link>
        </div>
      </div>
    </section>
  );
}