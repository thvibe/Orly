"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Does GuardianEye read my child's text messages?",
    a: "No. GuardianEye only analyzes images received through messaging apps. Text messages are never read, stored, or transmitted. We focus exclusively on detecting harmful imagery.",
  },
  {
    q: "How does the image detection work?",
    a: "GuardianEye uses AI-based image classification to scan incoming images for explicit, violent, or predatory content. When a harmful image is detected, an alert is immediately sent to the parent's device.",
  },
  {
    q: "Will my child know the app is installed?",
    a: "GuardianEye runs quietly in the background on Android. It does not display persistent notifications or app icons that would be disruptive. However, we always recommend having an open conversation with your child about online safety.",
  },
  {
    q: "Is this legal?",
    a: "Yes. As a parent or legal guardian, you have the right to install monitoring software on a minor child's device. GuardianEye is designed to be used responsibly and within legal boundaries. We recommend reviewing your local laws for specifics.",
  },
  {
    q: "Is GuardianEye available on iPhone?",
    a: "Not yet. GuardianEye is currently available for Android devices only. iOS support is on our roadmap and we'll announce it as soon as it's ready.",
  },
  {
    q: "Is my child's data stored or shared?",
    a: "No. Image analysis is processed locally on the device. We do not store images, messages, or personal data on external servers. Your family's privacy is non-negotiable.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-28 bg-slate-50/50">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-blue-600 uppercase tracking-wide mb-3">
            FAQ
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Questions parents ask
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-100 bg-white overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-medium text-slate-900 pr-4">
                  {faq.q}
                </span>
                <svg
                  className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === i && (
                <div className="px-6 pb-6 text-slate-500 leading-relaxed text-sm">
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
