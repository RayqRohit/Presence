"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type TabId = "ventures" | "services" | "clients" | "stack" | "connect";

interface Venture {
  id: string;
  name: string;
  description: string;
  href: string;
  icon: string;
  iconPadding: string;
  preview: string;
  previewAlt: string;
}

const TABS: { id: TabId; label: string }[] = [
  { id: "ventures", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "clients", label: "Clients" },
  { id: "stack", label: "Tech Stack" },
  { id: "connect", label: "Connect" },
];

const VENTURES: Venture[] = [
  {
    id: "pulseflow",
    name: "Pulseflow",
    description:
      "An AI-assisted product workspace that turns rough briefs into structured specs and interactive prototypes in minutes.",
    href: "https://github.com/",
    icon: "/images/icon-pulseflow.webp",
    iconPadding: "p-1.5",
    preview: "/images/preview-pulseflow.webp",
    previewAlt: "Pulseflow project preview",
  },
  {
    id: "monolith",
    name: "Monolith UI",
    description:
      "A minimal React & Tailwind component kit built for high-contrast interfaces, crisp typography, and smooth motion.",
    href: "https://github.com/",
    icon: "/images/icon-monolith.webp",
    iconPadding: "p-1.5",
    preview: "/images/preview-monolith.webp",
    previewAlt: "Monolith UI preview",
  },
  {
    id: "relay",
    name: "Relay",
    description:
      "A lightweight async update and client portal tool designed for solo builders and small product teams.",
    href: "https://github.com/",
    icon: "/images/icon-relay.webp",
    iconPadding: "p-1.5",
    preview: "/images/preview-relay.webp",
    previewAlt: "Relay app preview",
  },
  {
    id: "metricly",
    name: "Metricly",
    description:
      "A privacy-first web analytics and Core Web Vitals dashboard built for indie founders who want clarity without bloat.",
    href: "https://github.com/",
    icon: "/images/icon-metricly.webp",
    iconPadding: "p-1.5",
    preview: "/images/preview-metricly.webp",
    previewAlt: "Metricly analytics dashboard preview",
  },
  {
    id: "typegrid",
    name: "Typegrid",
    description:
      "A browser-based type scale and layout grid tool for designers to preview font pairings and spacing tokens live.",
    href: "https://github.com/",
    icon: "/images/icon-typegrid.webp",
    iconPadding: "p-1.5",
    preview: "/images/preview-typegrid.webp",
    previewAlt: "Typegrid typography and grid preview",
  },
];

const SERVICES = [
  {
    number: "01.",
    title: "Product & UI/UX Design",
    price: "Starts from $1,800",
  },
  {
    number: "02.",
    title: "Next.js Web App & Landing Page",
    price: "Starts from $2,500",
  },
  {
    number: "03.",
    title: "Design System & Component Kit",
    price: "Starts from $3,200",
  },
  {
    number: "04.",
    title: "Ongoing Product Advisory & Retainer",
    price: "Custom quote",
  },
  {
    number: "05.",
    title: "Interactive Prototype & MVP Sprint",
    price: "Starts from $2,200",
  },
  {
    number: "06.",
    title: "Performance & Accessibility Audit",
    price: "Starts from $950",
  },
  {
    number: "07.",
    title: "AI Workflow & Interface Integration",
    price: "Custom quote",
  },
];

const CONNECT_LINKS = [
  {
    label: "Twitter/X",
    handle: "@adrianblake",
    href: "https://x.com/",
    external: true,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Youtube",
    handle: "@adrianblake",
    href: "https://www.youtube.com/",
    external: true,
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Linkedin",
    handle: "adrianblake",
    href: "https://www.linkedin.com/",
    external: true,
    icon: (
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 11v5" />
        <path d="M8 8v.01" />
        <path d="M12 16v-5" />
        <path d="M16 16v-3a2 2 0 0 0-4 0" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    handle: "@adrianblake",
    href: "https://github.com/",
    external: true,
    icon: (
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    label: "Dribbble",
    handle: "@adrianblake",
    href: "https://dribbble.com/",
    external: true,
    icon: (
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
        <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
        <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
      </svg>
    ),
  },
  {
    label: "Email",
    handle: "hello@adrianblake.dev",
    href: "mailto:hello@adrianblake.dev",
    external: false,
    icon: (
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </svg>
    ),
  },
  {
    label: "Book a Call",
    handle: "cal.com",
    href: "https://cal.com",
    external: true,
    icon: (
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="17" rx="3" />
        <path d="M8 2v4" />
        <path d="M16 2v4" />
        <path d="M3 9h18" />
        <text
          x="12"
          y="17.5"
          textAnchor="middle"
          fontSize="7.5"
          fontWeight="700"
          fill="currentColor"
          stroke="none"
        >
          12
        </text>
      </svg>
    ),
  },
];

function ArrowRightIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transition-transform duration-300 ease-out group-hover:translate-x-0.5"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

const CLIENTS = [
  {
    name: "Emily Carter",
    handle: "@emilycarter · Northstar",
    avatar: "/images/client-emily.webp",
    quote:
      "Adrian redesigned our entire web app and rebuilt the frontend in Next.js in three weeks. Our sign-up conversion jumped immediately, and every interaction feels effortless.",
  },
  {
    name: "Marcus Chen",
    handle: "@marcuschen · Velo",
    avatar: "/images/client-marcus.webp",
    quote:
      "Rare to find someone who thinks equally deeply about typography, motion, and clean code. Adrian turned our rough prototype into a sharp, production-ready design system.",
  },
  {
    name: "Nadia Kapoor",
    handle: "@nadiakapoor · Kinetix",
    avatar: "/images/client-nadia.webp",
    quote:
      "Working with Adrian was seamless from day one. He asks the right product questions, ships fast without cutting corners, and leaves behind code our engineering team actually loves.",
  },
];

function QuoteIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="mt-1 shrink-0 text-black/35"
    >
      <path d="M4 11.5C4 8.8 5.4 6.8 7.5 6h2.7L8.4 11H11v6.5c0 .3-.2.5-.5.5h-6c-.3 0-.5-.2-.5-.5v-6zm9.5 0c0-2.7 1.4-4.7 3.5-5.5h2.7L17.9 11h2.6v6.5c0 .3-.2.5-.5.5h-6c-.3 0-.5-.2-.5-.5v-6z" />
    </svg>
  );
}

interface TechStackItem {
  name: string;
  category: string;
  href: string;
  icon?: string;
  svg?: React.ReactNode;
}

const TECH_STACK: TechStackItem[] = [
  {
    name: "Next.js",
    category: "Framework",
    href: "https://nextjs.org",
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10c1.91 0 3.694-.535 5.21-1.464L9.75 10.65V16H8.25V8h1.58l7.95 10.52A9.956 9.956 0 0 0 22 12c0-5.523-4.477-10-10-10Zm3.75 10.75-1.5-2V8h1.5v4.75Z" />
      </svg>
    ),
  },
  {
    name: "React",
    category: "UI Library",
    href: "https://react.dev",
    svg: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    category: "Language",
    href: "https://www.typescriptlang.org",
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M6.5 11.2h5.2v1.4H9.9v5.4H8.3v-5.4H6.5v-1.4Zm6.2 5.3c.5.3 1.1.5 1.8.5.7 0 1.1-.2 1.1-.6 0-.4-.3-.6-1.2-.8-1.2-.3-2-.8-2-1.8 0-1.1.9-1.9 2.4-1.9.7 0 1.4.2 1.9.4l-.4 1.3c-.4-.2-.9-.3-1.4-.3-.6 0-.9.2-.9.5 0 .4.4.5 1.3.8 1.3.3 2 .9 2 1.9 0 1.1-.9 2-2.6 2-.8 0-1.6-.2-2.1-.5l.5-1.6Z" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    category: "Styling",
    href: "https://tailwindcss.com",
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 6c-2.667 0-4.333 1.333-5 4 1-1.333 2.167-1.833 3.5-1.5.76.19 1.305.74 1.908 1.352C13.39 10.85 14.528 12 17 12c2.667 0 4.333-1.333 5-4-1 1.333-2.167 1.833-3.5 1.5-.76-.19-1.305-.74-1.908-1.352C15.61 7.15 14.472 6 12 6Zm-5 6c-2.667 0-4.333 1.333-5 4 1-1.333 2.167-1.833 3.5-1.5.76.19 1.305.74 1.908 1.352C8.39 16.85 9.528 18 12 18c2.667 0 4.333-1.333 5-4-1 1.333-2.167 1.833-3.5 1.5-.76-.19-1.305-.74-1.908-1.352C10.61 13.15 9.472 12 7 12Z" />
      </svg>
    ),
  },
  { name: "Figma", category: "Design", icon: "/images/stack-figma.png", href: "https://www.figma.com" },
  { name: "Framer", category: "Motion", icon: "/images/stack-framer.png", href: "https://www.framer.com" },
  {
    name: "Vercel",
    category: "Deployment",
    href: "https://vercel.com",
    svg: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 4 21 20H3L12 4Z" />
      </svg>
    ),
  },
  {
    name: "Linear",
    category: "Workflow",
    href: "https://linear.app",
    svg: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3.15 13.84a9.02 9.02 0 0 0 7.01 7.01L3.15 13.84Zm-.57-2.64 10.22 10.22c.48-.05.95-.14 1.4-.27L2.85 9.8c-.13.45-.22.92-.27 1.4Zm.97-3.44 12.69 12.69c.4-.2.78-.43 1.14-.69L4.24 6.62c-.26.36-.49.74-.69 1.14Zm1.9-2.46 13.25 13.25A9.01 9.01 0 0 0 5.45 5.3Z" />
      </svg>
    ),
  },
  { name: "Raycast", category: "Productivity", icon: "/images/stack-raycast.png", href: "https://www.raycast.com" },
];

const TAB_TITLES: Record<TabId, string> = {
  ventures: "Projects | Adrian Blake",
  services: "Services | Adrian Blake",
  clients: "Clients | Adrian Blake",
  stack: "Tech Stack | Adrian Blake",
  connect: "Connect | Adrian Blake",
};

function parseTabFromPath(pathname: string): TabId | null {
  const segment = pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
  if (segment === "" || segment === "ventures") return "ventures";
  if (segment === "services") return "services";
  if (segment === "clients") return "clients";
  if (segment === "tech-stack" || segment === "stack") return "stack";
  if (segment === "connect") return "connect";
  return null;
}

export default function PortfolioContent({
  initialTab = "ventures",
}: {
  initialTab?: TabId;
}) {
  const [activeTab, setActiveTab] = useState<TabId>(initialTab);
  const [hasSwitchedTab, setHasSwitchedTab] = useState(false);

  useEffect(() => {
    const syncFromPath = () => {
      const parsed = parseTabFromPath(window.location.pathname);
      if (parsed) {
        setHasSwitchedTab(true);
        setActiveTab(parsed);
      }
    };

    window.addEventListener("popstate", syncFromPath);
    return () => window.removeEventListener("popstate", syncFromPath);
  }, []);

  useEffect(() => {
    const isHome = window.location.pathname === "/";
    document.title =
      isHome && !hasSwitchedTab ? "Adrian Blake | Portfolio" : TAB_TITLES[activeTab];
  }, [activeTab, hasSwitchedTab]);

  const handleTabChange = (tabId: TabId) => {
    setHasSwitchedTab(true);
    setActiveTab(tabId);
    const slug = tabId === "stack" ? "tech-stack" : tabId;
    window.history.replaceState(null, "", `/${slug}`);
  };

  return (
    <div className="min-h-screen w-full bg-[#f9f9f9] text-black">
      <main className="mx-auto flex w-full max-w-[760px] flex-col gap-[64px] px-7 py-16 sm:gap-[80px] sm:px-6 sm:py-[100px]">
        {/* Hero / Profile Header */}
        <header className="flex w-full max-w-[460px] flex-col items-start gap-[28px]">
          {/* Avatar */}
          <div
            className="animate-appear-y relative h-[60px] w-[60px] overflow-hidden rounded-[15px] border-2 border-white shadow-[0_3px_12px_rgba(0,0,0,0.1)]"
            style={{ animationDelay: "200ms" }}
          >
            <Image
              src="/images/avatar-adrian.webp"
              alt="Adrian Blake portrait"
              fill
              sizes="60px"
              priority
              className="object-cover"
            />
          </div>

          {/* Name & Bio */}
          <div className="flex flex-col gap-[10px]">
            <h1
              className="animate-appear-y text-[22px] font-medium leading-[1.5] tracking-[-0.02em] text-black sm:text-[25px]"
              style={{ animationDelay: "350ms" }}
            >
              Hey, I&apos;m Adrian Blake.
            </h1>
            <p
              className="animate-appear-y text-[17px] font-medium leading-[1.5] tracking-[-0.02em] text-black/60 sm:text-[20px]"
              style={{ animationDelay: "450ms" }}
            >
              I&apos;m a Product Designer &amp; Web Developer.{" "}
              <br className="hidden sm:inline" />
              Building fast, minimal interfaces and digital products.
            </p>
          </div>

          {/* Social Links */}
          <nav aria-label="Social links" className="flex items-center gap-[15px]">
            <a
              href="https://x.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              style={{ animationDelay: "700ms" }}
              className="group animate-appear-y inline-flex text-black/90 transition-colors duration-200 ease-out hover:text-black"
            >
              <span className="inline-flex transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </span>
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              style={{ animationDelay: "750ms" }}
              className="group animate-appear-y inline-flex text-black/90 transition-colors duration-200 ease-out hover:text-black"
            >
              <span className="inline-flex transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none" />
                </svg>
              </span>
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              style={{ animationDelay: "800ms" }}
              className="group animate-appear-y inline-flex text-black/90 transition-colors duration-200 ease-out hover:text-black"
            >
              <span className="inline-flex transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <path d="M8 11v5" />
                  <path d="M8 8v.01" />
                  <path d="M12 16v-5" />
                  <path d="M16 16v-3a2 2 0 0 0-4 0" />
                </svg>
              </span>
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              style={{ animationDelay: "850ms" }}
              className="group animate-appear-y inline-flex text-black/90 transition-colors duration-200 ease-out hover:text-black"
            >
              <span className="inline-flex transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </span>
            </a>

            <a
              href="mailto:hello@adrianblake.dev"
              aria-label="Email"
              style={{ animationDelay: "900ms" }}
              className="group animate-appear-y inline-flex text-black/90 transition-colors duration-200 ease-out hover:text-black"
            >
              <span className="inline-flex transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
              </span>
            </a>
          </nav>
        </header>

        {/* Tabs + Content Section */}
        <section className="animate-appear-tabs flex w-full flex-col gap-10">
          {/* Category Pills */}
          <div
            role="tablist"
            aria-label="Portfolio sections"
            className="flex flex-nowrap items-center gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:gap-1 sm:overflow-visible"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(tab.id)}
                  className={`shrink-0 whitespace-nowrap cursor-pointer rounded-full px-4 py-1.5 text-[15px] font-normal leading-[1.6] tracking-[-0.02em] transition-all duration-200 sm:text-[16px] ${isActive
                    ? "bg-black text-white shadow-sm selection:bg-white/25 selection:text-white"
                    : "bg-transparent text-black/60 hover:text-black"
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div key={activeTab} className={hasSwitchedTab ? "animate-tab-panel" : undefined}>
            {/* Ventures Tab */}
            {activeTab === "ventures" && (
              <div className="flex flex-col gap-5">
                {VENTURES.map((venture, index) => (
                  <article
                    key={venture.id}
                    className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-[20px] border border-[#eeeeee] bg-white p-6 shadow-[0_10px_25px_rgba(0,0,0,0.03)] transition-shadow duration-300 hover:shadow-[0_14px_35px_rgba(0,0,0,0.06)] md:min-h-[250px] md:flex-row md:items-stretch md:p-8"
                  >
                    {/* Left Info */}
                    <div className="z-10 flex max-w-[300px] flex-col justify-between gap-5">
                      <div className="flex flex-col gap-4">
                        <div className="relative h-11 w-11 overflow-hidden rounded-[11px] border border-[#eeeeee] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                          <Image
                            src={venture.icon}
                            alt={`${venture.name} icon`}
                            fill
                            sizes="44px"
                            priority={index === 0}
                            decoding="async"
                            className={`object-contain ${venture.iconPadding}`}
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <h2 className="text-[20px] font-medium leading-[1.4] tracking-[-0.02em] text-black">
                            {venture.name}
                          </h2>
                          <p className="text-[15px] font-normal leading-[1.6] tracking-[-0.02em] text-black/50">
                            {venture.description}
                          </p>
                        </div>
                      </div>

                      <div>
                        <a
                          href={venture.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-black px-4 py-1.5 text-[14px] font-medium leading-[1.6] tracking-[-0.02em] text-black transition-colors duration-200 hover:bg-black hover:text-white"
                        >
                          <span>View project</span>
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                          >
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </a>
                      </div>
                    </div>

                    {/* Right Preview Image */}
                    <div className="relative h-[200px] w-full md:h-auto md:w-[270px] md:shrink-0">
                      <div className="relative h-full w-full overflow-hidden rounded-[10px] border border-[#eeeeee] bg-[#f9f9f9] shadow-[0_10px_25px_rgba(0,0,0,0.06)] transition-transform duration-300 group-hover:scale-[1.02] md:absolute md:-bottom-10 md:-right-10 md:top-0 md:h-[260px] md:w-[320px]">
                        <Image
                          src={venture.preview}
                          alt={venture.previewAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 320px"
                          priority={index === 0}
                          decoding="async"
                          className="object-cover object-left-top"
                        />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Services Tab */}
            {activeTab === "services" && (
              <div className="flex flex-col">
                <div className="flex flex-col">
                  {SERVICES.map((service) => (
                    <div
                      key={service.number}
                      className="flex flex-col items-start gap-3 border-b border-black/[0.06] py-6 sm:flex-row sm:items-center sm:justify-between sm:py-7"
                    >
                      <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-baseline sm:gap-3.5">
                        <span className="text-[16px] font-medium tabular-nums tracking-[-0.02em] text-black/40">
                          {service.number}
                        </span>
                        <h2 className="text-[17px] font-medium tracking-[-0.02em] text-black">
                          {service.title}
                        </h2>
                      </div>
                      <span className="rounded-full border border-black/[0.08] bg-white/70 px-3.5 py-1 text-[14px] font-normal tracking-[-0.01em] text-black/80 sm:text-[13px]">
                        {service.price}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="mailto:hello@adrianblake.dev?subject=Book%20a%20call"
                    className="group inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-[14px] font-medium tracking-[-0.02em] text-white selection:bg-white/25 selection:text-white transition-all duration-300 ease-out hover:opacity-85"
                  >
                    <span>Book a call</span>
                    <ArrowRightIcon />
                  </a>
                  <a
                    href="mailto:hello@adrianblake.dev"
                    className="group inline-flex items-center gap-2 rounded-full border border-black px-5 py-2.5 text-[14px] font-medium tracking-[-0.02em] text-black transition-all duration-300 ease-out hover:bg-black hover:text-white"
                  >
                    <span>Send email</span>
                    <ArrowRightIcon />
                  </a>
                </div>
              </div>
            )}

            {/* Clients Tab */}
            {activeTab === "clients" && (
              <div className="flex flex-col">
                {CLIENTS.map((client) => (
                  <article
                    key={client.name}
                    className="flex flex-col items-start gap-3 border-b border-black/[0.06] py-7 first:pt-2 sm:flex-row sm:gap-4 sm:py-8"
                  >
                    <QuoteIcon />
                    <div className="flex w-full flex-1 flex-col gap-5">
                      <p className="text-[18px] font-normal leading-[1.6] tracking-[-0.02em] text-black sm:text-[19px]">
                        &quot;{client.quote}&quot;
                      </p>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="relative h-10 w-10 overflow-hidden rounded-[10px] border border-[#eeeeee] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
                            <Image
                              src={client.avatar}
                              alt={client.name}
                              fill
                              sizes="40px"
                              loading="eager"
                              decoding="async"
                              className="object-cover"
                            />
                          </div>
                          <span className="text-[17px] font-medium tracking-[-0.02em] text-black">
                            {client.name}
                          </span>
                        </div>
                        <span className="text-[15px] font-normal tracking-[-0.01em] text-black/40">
                          {client.handle}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Tech Stack Tab */}
            {activeTab === "stack" && (
              <div className="grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-3">
                {TECH_STACK.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex h-[132px] flex-col items-center justify-center gap-2.5 rounded-[16px] border border-[#eeeeee] bg-[#fcfcfc] px-4 text-center transition-colors duration-300 ease-out hover:border-black/20 hover:bg-white md:h-[136px] md:px-5"
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="absolute right-3.5 top-3.5 -translate-x-1.5 translate-y-1.5 text-black/30 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                    <div className="relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-[7px] text-black">
                      {item.icon ? (
                        <Image
                          src={item.icon}
                          alt={`${item.name} icon`}
                          fill
                          sizes="28px"
                          loading="eager"
                          decoding="async"
                          className="object-contain"
                        />
                      ) : (
                        item.svg
                      )}
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-center text-[15px] font-medium tracking-[-0.02em] text-black sm:text-[16px]">
                        {item.name}
                      </span>
                      <span className="text-[12px] font-normal tracking-[-0.01em] text-black/45">
                        {item.category}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            )}

            {/* Connect Tab */}
            {activeTab === "connect" && (
              <div className="flex flex-col gap-7 pt-1">
                {CONNECT_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="group inline-flex w-fit items-center gap-4 text-black transition-opacity duration-200 hover:opacity-70"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center text-black">
                      {item.icon}
                    </span>
                    <span className="flex items-baseline gap-2.5">
                      <span className="text-[18px] font-medium tracking-[-0.02em] text-black">
                        {item.label}
                      </span>
                      <span className="text-[16px] font-normal tracking-[-0.01em] text-black/45">
                        {item.handle}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Subtle Bottom Fade (matching reference) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 right-0 z-10 h-24 bg-gradient-to-t from-[#f9f9f9] to-transparent"
      />
    </div>
  );
}
