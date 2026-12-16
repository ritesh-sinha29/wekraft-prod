"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export interface FAQItem {
  question: string;
  answer: string;
}

interface CompareFAQProps {
  competitorName: string;
  faqs: FAQItem[];
}

const COMPARE_PAGES = [
  { name: "Linear", href: "/web/wekraft-vs-linear" },
  { name: "Jira", href: "/web/wekraft-vs-jira" },
  { name: "Asana", href: "/web/wekraft-vs-asana" },
  { name: "Notion", href: "/web/wekraft-vs-notion" },
  { name: "Plane", href: "/web/wekraft-vs-plane" },
];

export default function CompareFAQ({ competitorName, faqs }: CompareFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-16 border-t border-white/[0.05] relative z-10">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-white mb-2">
          Frequently Asked Questions
        </h2>
        <p className="text-neutral-400 text-sm">
          Everything you need to know about switching from {competitorName} to WeKraft.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="border border-white/[0.06] bg-neutral-950/20 rounded-xl overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-5 text-left text-white font-medium hover:bg-white/[0.01] transition-all"
              >
                <span className="text-sm font-semibold pr-4">{faq.question}</span>
                <ChevronDown
                  className={cn(
                    "w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-300",
                    isOpen && "rotate-180 text-white"
                  )}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                  >
                    <div className="p-5 pt-0 text-xs text-neutral-400 leading-relaxed font-normal border-t border-white/[0.04] bg-white/[0.005]">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Cross-links to other comparisons & conversion paths */}
      <div className="mt-14 pt-8 border-t border-white/[0.06] flex flex-col items-center gap-5">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs text-neutral-500 mr-1">Compare WeKraft:</span>
          {COMPARE_PAGES.filter(
            (item) => item.name.toLowerCase() !== competitorName.toLowerCase()
          ).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs px-3 py-1.5 rounded-full border border-white/[0.08] bg-neutral-950/60 text-neutral-300 hover:text-white hover:border-white/20 transition-colors"
            >
              WeKraft vs {item.name}
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
          <Link
            href="/sign-up"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-black font-medium hover:bg-neutral-200 transition-colors"
          >
            Start Free Workspace
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/web/pricing"
            className="text-neutral-300 hover:text-white underline underline-offset-4 transition-colors"
          >
            View Pricing Plans
          </Link>
          <Link
            href="/web/faq"
            className="text-neutral-300 hover:text-white underline underline-offset-4 transition-colors"
          >
            Security & Encryption FAQ
          </Link>
        </div>
      </div>
    </div>
  );
}
