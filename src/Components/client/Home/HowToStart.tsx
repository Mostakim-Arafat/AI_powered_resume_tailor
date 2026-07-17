"use client";

import React from "react";

export default function HowToStart() {
  const steps = [
    {
      num: "01",
      title: "Upload Documents",
      desc: "Drag and drop your base resume and paste the target job description.",
    },
    {
      num: "02",
      title: "AI Analysis",
      desc: "Our platform extracts key skills, requirements, and missing credentials.",
    },
    {
      num: "03",
      title: "Export & Apply",
      desc: "Download a matching, highly optimized PDF or Word format copy instantly.",
    },
  ];

  return (
    <section className="bg-white py-20 px-6 border-b border-amber-100">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-black text-center mb-12 tracking-tight">
          Three Steps to Perfect Fit
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.num}
              className="p-6 bg-amber-50 rounded-xl border border-amber-200 flex flex-col justify-between"
            >
              <div>
                <span className="text-3xl font-black text-black block mb-4">
                  {step.num}
                </span>
                <h3 className="text-xl font-bold text-black mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}