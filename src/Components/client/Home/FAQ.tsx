"use client";

import React, { useState } from "react";

export default function FAQ() {
  const faqs = [
    {
      q: "Does this save my original file settings?",
      a: "Yes, our extraction process only targets raw copy content. Your master resume files remain intact and untouched on your local filesystem.",
    },
    {
      q: "How does the AI optimize for ATS rules?",
      a: "It detects industry-specific nouns, hard skills, and experience descriptors from the input description and maps them contextually into your profile.",
    },
    {
      q: "Is my personal data shared with the models?",
      a: "Only content relevant to structural matching is dispatched to API processing nodes. Your personal credentials and metadata are omitted.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="bg-amber-50 py-20 px-6 border-b border-amber-100">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-black text-center mb-12 tracking-tight">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-amber-200 rounded-xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full flex justify-between items-center p-5 text-left font-bold text-black hover:bg-amber-50/50 transition-colors"
              >
                <span>{faq.q}</span>
                <span className="text-lg select-none">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>
              {activeIndex === index && (
                <div className="p-5 pt-0 border-t border-amber-100 text-sm text-gray-700 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}