import AIFirstSection from "@/modules/web/AIFirstSection";
import AllInOneSection from "@/modules/web/AllInOneSection";
import BeyondCode from "@/modules/web/BeyondCode";
import CustomerStories from "@/modules/web/CustomerStories";
import Hero from "@/modules/web/Hero";
import InfraSection from "@/modules/web/infraSection";
import Navbar from "@/modules/web/Navbar";
import Section1 from "@/modules/web/Section1";
import WhyWeKraft from "@/modules/web/WhyWeKraft";
import Testimonials from "@/modules/web/Testimonials";
import ProjectOnSteroids from "@/modules/web/ProjectOnSteroids";
import TrustedBy from "@/modules/web/TrustedBy";
import WallOfLove from "@/modules/web/WallOfLove";
import Footer from "@/modules/web/Footer";
import FAQ from "@/modules/web/FAQ";
import type { Metadata } from "next";
import StructuredData from "@/components/StructuredData";

export const metadata: Metadata = {
  title: {
    absolute: "WeKraft | AI Project Management for Software Teams",
  },
  description:
    "AI-first project management for software teams, synced with GitHub. Plan sprints, track issues and ship faster with an AI PM agent.",
  alternates: {
    canonical: "https://wekraft.tech/web",
  },
  openGraph: {
    title: "WeKraft | AI Project Management for Software Teams",
    description:
      "AI-first project management for software teams, synced with GitHub. Plan sprints, track issues and ship faster with an AI PM agent.",
    url: "https://wekraft.tech/web",
    siteName: "WeKraft",
    images: [{ url: "/hero.png", width: 1200, height: 630, alt: "WeKraft AI project management dashboard" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WeKraft | AI Project Management for Software Teams",
    description:
      "AI-first project management for software teams, synced with GitHub. Plan sprints, track issues and ship faster with an AI PM agent.",
    images: ["/hero.png"],
  },
};

const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://wekraft.tech/web/#softwareapp",
  "name": "WeKraft",
  "operatingSystem": "All",
  "applicationCategory": "BusinessApplication",
  "description": "Next-generation AI project management platform and collaborative workspace built for software teams. Integrated with VS Code, Git, and custom PM agents.",
  "offers": {
    "@type": "AggregateOffer",
    "priceCurrency": "USD",
    "lowPrice": "0",
    "highPrice": "20",
    "offerCount": "3"
  }
};

const WebPage = () => {
  return (
    <div className="bg-black scroll-smooth selection:bg-blue-500/30 min-h-screen relative">
      <StructuredData data={softwareAppSchema} />
      <Navbar />
      <Hero />
      <TrustedBy />
      <Section1 />
      <WhyWeKraft />
      <BeyondCode />
      <AIFirstSection />
      <AllInOneSection />
      <InfraSection />
      <FAQ />
      <Testimonials />
      <ProjectOnSteroids />
      <Footer />
    </div>
  );
};

export default WebPage;
