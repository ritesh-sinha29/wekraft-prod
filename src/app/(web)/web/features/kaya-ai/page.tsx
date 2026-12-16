import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/modules/web/Navbar";
import Footer from "@/modules/web/Footer";
import StructuredData from "@/components/StructuredData";
import { ArrowRight, Bot, CheckCircle2, FileText, GitBranch, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Kaya AI: Autonomous Project Manager for Engineering Teams",
  description:
    "Meet Kaya, WeKraft's AI Product Manager agent. Automate sprint planning, PRD parsing, backlog triage, and issue creation directly inside your developer workspace.",
  alternates: {
    canonical: "https://wekraft.tech/web/features/kaya-ai",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://wekraft.tech/web",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Kaya AI",
      item: "https://wekraft.tech/web/features/kaya-ai",
    },
  ],
};

const faqs = [
  {
    question: "What does Kaya AI do inside WeKraft?",
    answer:
      "Kaya is an autonomous AI Product Manager embedded directly in your WeKraft workspace. It parses PRDs into structured tasks, triages incoming issues, summarizes team discussions, and helps plan sprints using live project context.",
  },
  {
    question: "How is Kaya AI different from a generic LLM chatbot?",
    answer:
      "Unlike standalone chat apps, Kaya operates with direct access to your project boards, sprints, repositories, and persistent memory. It can query workspace records and draft actionable tickets without manual copy-pasting.",
  },
  {
    question: "Which WeKraft plans include Kaya AI?",
    answer:
      "You can start exploring WeKraft on the Free plan, and unlock full AI PM agent capabilities on Plus ($9/mo) and Pro ($20/mo) plans.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const capabilities = [
  {
    icon: FileText,
    title: "PRD-to-Sprint Breakdown",
    description:
      "Turn product specs and markdown wikis into structured epics, subtasks, and sprint-ready tickets in seconds.",
  },
  {
    icon: Bot,
    title: "Context-Aware Backlog Triage",
    description:
      "Kaya inspects open issues, priorities, and team capacity so bottlenecks are surfaced before standup.",
  },
  {
    icon: GitBranch,
    title: "Connected to Code & Meetings",
    description:
      "Works alongside your GitHub repositories, Teamspace channels, and video standups in one unified workspace.",
  },
];

export default function KayaAiFeaturePage() {
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-blue-500/30 overflow-hidden relative">
      <StructuredData data={[breadcrumbSchema, faqSchema]} />
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 md:px-8 pt-32 pb-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-neutral-300 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            Autonomous AI Product Manager
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            Kaya AI: Your Autonomous Project Manager for Software Teams
          </h1>
          <p className="mt-5 text-base md:text-lg text-neutral-400 leading-relaxed">
            Kaya is WeKraft&apos;s built-in AI PM agent that connects directly to your tasks, sprints,
            documents, and repositories—turning specs into executable tickets and keeping engineering
            cycles on track without context switching.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-colors"
            >
              Start Free Workspace
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/web/docs/kaya-pm"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 text-sm font-medium text-neutral-200 hover:bg-white/5 transition-colors"
            >
              Read Kaya PM Docs
            </Link>
          </div>
        </div>

        <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-neutral-950/60 p-6"
              >
                <Icon className="w-5 h-5 text-blue-400 mb-4" />
                <h2 className="text-lg font-semibold text-white">{item.title}</h2>
                <p className="mt-2 text-sm text-neutral-400 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </section>

        <section className="mt-16 rounded-2xl border border-white/10 bg-neutral-950/50 p-6 md:p-8">
          <h2 className="text-2xl font-bold text-white">
            Standalone AI Chat vs. Kaya AI Inside WeKraft
          </h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-neutral-400">
                  <th className="py-3 pr-4 font-medium">Workflow</th>
                  <th className="py-3 px-4 font-medium">Generic AI Chat</th>
                  <th className="py-3 pl-4 font-medium text-white">WeKraft Kaya AI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-neutral-300">
                <tr>
                  <td className="py-3 pr-4">Sprint &amp; backlog context</td>
                  <td className="py-3 px-4 text-neutral-500">Manual copy-paste required</td>
                  <td className="py-3 pl-4">
                    <span className="inline-flex items-center gap-1.5 text-white">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      Reads live tasks, issues &amp; sprints
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4">Task &amp; ticket creation</td>
                  <td className="py-3 px-4 text-neutral-500">Text output only</td>
                  <td className="py-3 pl-4">
                    <span className="inline-flex items-center gap-1.5 text-white">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      Creates &amp; updates structured records
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4">Team collaboration</td>
                  <td className="py-3 px-4 text-neutral-500">Single-player thread</td>
                  <td className="py-3 pl-4">
                    <span className="inline-flex items-center gap-1.5 text-white">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      Embedded in Teamspace &amp; project boards
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl border border-white/10 bg-neutral-950/50 p-5"
              >
                <h3 className="text-base font-semibold text-white">{faq.question}</h3>
                <p className="mt-2 text-sm text-neutral-400 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
