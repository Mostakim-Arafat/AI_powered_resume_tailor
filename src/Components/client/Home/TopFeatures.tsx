"use client";

import React from "react";

export default function TopFeatures() {
  const features = [
    {
      title: "ATS Optimization Engine",
      desc: "Instantly score and align your resume format with modern automated screeners.",
    },
    {
      title: "Smart Text Extraction",
      desc: "Robust local processing support for PDF, DOCX, and raw images via OCR tools.",
    },
    {
      title: "Tone & Voice Calibration",
      desc: "Instruct the AI to generate modern professional, technical, or executive tones.",
    },
    {
      title: "Interactive Editing Flow",
      desc: "Review and edit differences between your past version and your new draft live.",
    },
  ];

  return (
    <section className="bg-white py-20 px-6 border-b border-amber-100">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-black text-center mb-12 tracking-tight">
          Engineered to Land Interviews
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="p-6 bg-amber-50 border border-amber-200 rounded-xl hover:bg-amber-100/50 transition-colors duration-200"
            >
              <h3 className="text-lg font-bold text-black mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-700 text-xs leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}