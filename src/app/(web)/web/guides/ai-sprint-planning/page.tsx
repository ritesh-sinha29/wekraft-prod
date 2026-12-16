import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/modules/web/Navbar";
import Footer from "@/modules/web/Footer";
import StructuredData from "@/components/StructuredData";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "How to Run AI-Assisted Sprints Without Context Switching",
  description:
    "A practical workflow for engineering teams to go from PRD to sprint backlog, GitHub branches, VS Code sync, and standups in one unified AI workspace.",
  alternates: {
    canonical: "https://wekraft.tech/web/guides/ai-sprint-planning",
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
      name: "AI Sprint Planning Guide",
      item: "https://wekraft.tech/web/guides/ai-sprint-planning",
    },
  ],
};

const faqs = [
  {
    question: "How does AI-assisted sprint planning work in WeKraft?",
    answer:
      "In WeKraft, product managers write specs in project wikis, and Kaya AI converts them into structured tasks and subtasks. Engineers then link those tasks to GitHub branches and update progress directly from VS Code.",
  },
  {
    question: "Can we still review and approve AI-generated sprint tasks?",
    answer:
      "Yes. Kaya drafts sprint tasks and backlog updates for your team to review, prioritize, and assign before locking the cycle.",
  },
  {
    question: "How does this reduce tool sprawl for software teams?",
    answer:
      "Instead of splitting specs in Notion, tickets in Jira or Linear, chat in Slack, and standups in Zoom, WeKraft keeps your docs, sprints, Teamspace chat, video meetings, and Git activity in one workspace.",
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

const steps = [
  {
    step: "01",
    title: "Draft the Spec in Project Docs",
    detail:
      "Capture requirements, edge cases, and acceptance criteria in markdown right alongside your engineering board.",
  },
  {
    step: "02",
    title: "Break Down Tasks with Kaya AI",
    detail:
      "Ask Kaya to convert the specification into prioritized sprint tasks, issue types, and clear acceptance checklists.",
  },
  {
    step: "03",
    title: "Sync Branches & Update from VS Code",
    detail:
      "Developers pick up assigned tasks inside VS Code, link GitHub commits, and log focused work time without leaving the editor.",
  },
  {
    step: "04",
    title: "Run Standups & Close the Cycle",
    detail:
      "Host quick audio/video huddles in Team Meet, inspect repo heatmaps, and carry remaining items cleanly into the next sprint.",
  },
];

export default function AiSprintPlanningGuidePage() {
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-blue-500/30 overflow-hidden relative">
      <StructuredData data={[breadcrumbSchema, faqSchema]} />
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 md:px-8 pt-32 pb-20 relative z-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-neutral-300 mb-6">
            <BookOpen className="w-3.5 h-3.5 text-blue-400" />
            Engineering Workflow Guide
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            How to Run AI-Assisted Sprints Without Context Switching
          </h1>
          <p className="mt-5 text-base md:text-lg text-neutral-400 leading-relaxed">
            Most software teams lose hours every week copying requirements from docs into issue
            trackers, chasing status updates in chat, and switching between their IDE and browser.
            Here is a streamlined 4-step sprint workflow inside WeKraft.
          </p>
        </div>

        <section className="mt-14 space-y-4">
          {steps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-white/10 bg-neutral-950/60 p-6 flex flex-col sm:flex-row gap-4 sm:items-start"
            >
              <span className="text-xs font-mono font-semibold text-blue-400 px-2.5 py-1 rounded-md bg-blue-500/10 border border-blue-500/20 w-fit">
                STEP {item.step}
              </span>
              <div>
                <h2 className="text-lg font-semibold text-white">{item.title}</h2>
                <p className="mt-1.5 text-sm text-neutral-400 leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-14 rounded-2xl border border-white/10 bg-neutral-950/50 p-6 md:p-8">
          <h2 className="text-xl font-bold text-white">Related Capabilities &amp; Docs</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <Link href="/web/features/kaya-ai" className="text-blue-400 hover:underline">
                Kaya AI Autonomous Project Manager
              </Link>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <Link href="/web/features/ide-git-sync" className="text-blue-400 hover:underline">
                VS Code &amp; GitHub Synchronization
              </Link>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <Link href="/web/docs/sprints" className="text-blue-400 hover:underline">
                Sprints Documentation
              </Link>
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-colors"
            >
              Start Free Workspace
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/web/pricing"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 text-sm font-medium text-neutral-200 hover:bg-white/5 transition-colors"
            >
              View Pricing
            </Link>
          </div>
        </section>

        <section className="mt-14">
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
