import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/modules/web/Navbar";
import Footer from "@/modules/web/Footer";
import StructuredData from "@/components/StructuredData";
import { ArrowRight, CheckCircle2, Code2, GitBranch, Timer } from "lucide-react";

export const metadata: Metadata = {
  title: "VS Code & GitHub Sync: Manage Sprints Inside Your IDE",
  description:
    "Sync GitHub repositories, branches, commits, and project tasks directly with VS Code. Log time and update sprint issues without leaving your editor.",
  alternates: {
    canonical: "https://wekraft.tech/web/features/ide-git-sync",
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
      name: "VS Code & GitHub Sync",
      item: "https://wekraft.tech/web/features/ide-git-sync",
    },
  ],
};

const faqs = [
  {
    question: "How does WeKraft sync with VS Code?",
    answer:
      "The WeKraft VS Code extension authenticates via a secure handshake with your WeKraft workspace. Developers can view assigned tasks, update statuses, and track work time directly from their editor.",
  },
  {
    question: "What does the GitHub integration track?",
    answer:
      "WeKraft connects to your GitHub repositories to surface active branches, commit logs, and repository heatmaps alongside your project sprints and issue boards.",
  },
  {
    question: "Do we need separate tools for time tracking and issue boards?",
    answer:
      "No. Time logs, sprint boards, GitHub repo activity, and IDE updates live inside the same WeKraft workspace.",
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

const pillars = [
  {
    icon: Code2,
    title: "Native VS Code Handshake",
    description:
      "Authenticate your local editor in seconds and keep sprint tasks, priorities, and status updates within arm's reach.",
  },
  {
    icon: GitBranch,
    title: "GitHub Branch & Commit Visibility",
    description:
      "Link repositories directly to WeKraft projects to monitor branch activity, commits, and codebase heatmaps.",
  },
  {
    icon: Timer,
    title: "Effortless IDE Time Logging",
    description:
      "Track focused coding sessions directly against sprint tasks without switching browser tabs.",
  },
];

export default function IdeGitSyncFeaturePage() {
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-blue-500/30 overflow-hidden relative">
      <StructuredData data={[breadcrumbSchema, faqSchema]} />
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 md:px-8 pt-32 pb-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-neutral-300 mb-6">
            <Code2 className="w-3.5 h-3.5 text-blue-400" />
            Developer-First Synchronization
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            VS Code &amp; GitHub Sync Built for High-Velocity Engineering
          </h1>
          <p className="mt-5 text-base md:text-lg text-neutral-400 leading-relaxed">
            Stop losing momentum switching between your editor, GitHub, and bloated issue trackers.
            WeKraft connects your repositories and VS Code directly to your sprint boards and time
            logs.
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
              href="/web/docs/extension"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 text-sm font-medium text-neutral-200 hover:bg-white/5 transition-colors"
            >
              VS Code Setup Docs
            </Link>
          </div>
        </div>

        <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((item) => {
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
            Why Engineering Teams Sync Their IDE with WeKraft
          </h2>
          <ul className="mt-5 space-y-3 text-sm text-neutral-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span>Real-time Convex sync updates project boards the moment tasks change.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span>
                Repository heatmaps and commit visibility reduce status-check interruptions.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span>
                Compare how WeKraft stacks up against{" "}
                <Link href="/web/wekraft-vs-linear" className="text-blue-400 hover:underline">
                  Linear
                </Link>{" "}
                and{" "}
                <Link href="/web/wekraft-vs-jira" className="text-blue-400 hover:underline">
                  Jira
                </Link>
                .
              </span>
            </li>
          </ul>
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
