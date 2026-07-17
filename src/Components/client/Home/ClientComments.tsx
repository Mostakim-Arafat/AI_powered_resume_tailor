"use client";

import React from "react";

export default function ClientComment() {
  const testimonials = [
    {
      quote: "This tool secured me 3 interviews in a single week. The alignment was scary accurate.",
      author: "Sarah Jenkins",
      role: "Software Engineer",
    },
    {
      quote: "No more manual keyword matching. It handles compliance and ATS structure flawlessly.",
      author: "Marcus Vance",
      role: "Product Manager",
    },
  ];

  return (
    <section className="bg-amber-50 py-20 px-6 border-b border-amber-100">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-black text-center mb-12 tracking-tight">
          What Job Seekers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((item, index) => (
            <blockquote
              key={index}
              className="p-8 bg-white border border-amber-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
            >
              <p className="text-gray-700 italic text-base leading-relaxed mb-6">
                {item.quote}
              </p>
              <div>
                <cite className="not-italic font-bold text-black block">
                  {item.author}
                </cite>
                <span className="text-xs text-gray-500 font-medium">
                  {item.role}
                </span>
              </div>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}