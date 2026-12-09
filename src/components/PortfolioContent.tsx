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
  { id: "ventures", label: "Ventures" },
  { id: "services", label: "Services" },
  { id: "clients", label: "Clients" },
  { id: "stack", label: "Tech Stack" },
  { id: "connect", label: "Connect" },
];

const VENTURES: Venture[] = [
  {
    id: "framerit",
    name: "FramerIt",
    description:
      "Create stunning Framer websites in minutes with our Clean & Responsive Templates, and establish an online presence effortlessly.",
    href: "https://framerit.com/",
    icon: "/images/NmItCE45qgBARJo5JPkStT4gll8.webp",
    iconPadding: "p-2.5",
    preview: "/images/a4mvLrI5QTPRAvZG4ylOMh9Dk4bf23.webp",
    previewAlt: "FramerIt Website",
  },
  {
    id: "framer",
    name: "Framer",
    description:
      "A true design canvas, not just a visual HTML editor. Framer is the website builder loved by designers worldwide.",
    href: "https://www.framer.com/",
    icon: "/images/CLpy3q8DMzJfJ41jKFv0toHk2o17f5.webp",
    iconPadding: "p-1.5",
    preview: "/images/NpsdPQlu77j8j6CWjIOgmmbVwfg9ae5.webp",
    previewAlt: "Framer Website",
  },
  {
    id: "contra",
    name: "Contra",
    description:
      "Contra is a network of independent creatives, connecting you with the talent and tools to get work underway.",
    href: "https://contra.com/",
    icon: "/images/contra-icon.svg",
    iconPadding: "p-2.5",
    preview: "/images/zreB7SZjg2GvAHfoV4Qm0kcDa6U9ae5.webp",
    previewAlt: "Contra Website",
  },
];

const SERVICES = [
  {
    number: "01.",
    title: "Framer landing page Design + Dev",
    price: "Starts from $1,500",
  },
  {
    number: "02.",
    title: "Multi-page website in Framer",
    price: "Starts from $3,000",
  },
  {
    number: "03.",
    title: "Framer Migration",
    price: "DM for quote",
  },
  {
    number: "04.",
    title: "Framer Website Maintenance",
    price: "DM for quote",
  },
];

const CONNECT_LINKS = [
  {
    label: "Twitter/X",
    handle: "@rohitkumar",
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
    handle: "@rohitkumar",
    href: "https://www.youtube.com/",
    external: true,
    icon: (
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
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
    handle: "rohitkumar",
    href: "https://www.linkedin.com/",
    external: true,
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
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
    label: "Framer Marketplace",
    handle: "@rohitkumar",
    href: "https://www.framer.com/",
    external: true,
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 2h16v6.667h-8L4 2zm0 6.667h8l8 6.666H4V8.667zm0 6.666h8V22l-8-6.667z" />
      </svg>
    ),
  },
  {
    label: "Contra",
    handle: "rohitkumar",
    href: "https://contra.com/",
    external: true,
    icon: (
      <svg width="19" height="19" viewBox="0 0 64 64" fill="none">
        <path d="M32 4Q36 28 60 32Q36 36 32 60Q28 36 4 32Q28 28 32 4Z" fill="currentColor" />
        <path d="M32 15Q34.5 29.5 49 32Q34.5 34.5 32 49Q29.5 34.5 15 32Q29.5 29.5 32 15Z" fill="#f9f9f9" />
        <path d="M32 25Q33.5 30.5 39 32Q33.5 33.5 32 39Q30.5 33.5 25 32Q30.5 30.5 32 25Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Email",
    handle: "hello@rohitkumar.dev",
    href: "mailto:hello@rohitkumar.dev",
    external: false,
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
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
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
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
    name: "Emily Johnson",
    handle: "@emilyj",
    avatar: "/images/client-emily.png",
    quote:
      "The website is awesome! It's user-friendly & visually appealing. I was able to customize it effortlessly, which saved me so much time. Highly recommend it to anyone looking for simplicity and efficiency in their projects!",
  },
  {
    name: "Michael Smith",
    handle: "@michaels",
    avatar: "/images/client-michael.png",
    quote:
      "I absolutely love the design! It's perfect for organizing my tasks and projects. The layout is clean, making it easy to navigate. I appreciate the attention to detail. This has become an essential tool in my daily routine!",
  },
  {
    name: "Jessica Brown",
    handle: "@jessicab",
    avatar: "/images/client-jessica.png",
    quote:
      "Working with Rohit is a game-changer! He helped me streamline my processes and stay focused. The design is sleek and modern, which keeps me motivated. I can't imagine working without it now. Truly a must-have for anyone seeking clarity in their work!",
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

const TECH_STACK = [
  { name: "Framer", icon: "/images/stack-framer.png", href: "https://www.framer.com" },
  { name: "Raycast", icon: "/images/stack-raycast.png", href: "https://www.raycast.com" },
  { name: "Typefully", icon: "/images/stack-typefully.png", href: "https://typefully.com" },
  { name: "Arc", icon: "/images/stack-arc.png", href: "https://arc.net" },
  { name: "Figma", icon: "/images/stack-figma.png", href: "https://www.figma.com" },
  { name: "Screen Studio", icon: "/images/stack-screenstudio.png", href: "https://www.screen.studio" },
  { name: "Superhuman", icon: "/images/stack-superhuman.png", href: "https://superhuman.com" },
  { name: "LemonSqueezy", icon: "/images/stack-lemonsqueezy.png", href: "https://www.lemonsqueezy.com" },
  { name: "Things", icon: "/images/stack-things.png", href: "https://culturedcode.com/things/" },
];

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
              src="/images/vNTpC54tAMX1qyqFOcFM30s417f5.webp"
              alt="Rohit Kumar portrait"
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
              Hey, I&apos;m Rohit Kumar.
            </h1>
            <p
              className="animate-appear-y text-[17px] font-medium leading-[1.5] tracking-[-0.02em] text-black/60 sm:text-[20px]"
              style={{ animationDelay: "450ms" }}
            >
              I&apos;m a Web Designer, Music Artist &amp; Photographer.{" "}
              <br className="hidden sm:inline" />I spend most of time thinking about Tea.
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
              className="animate-appear-y text-black/85 transition-colors duration-200 hover:-translate-y-0.5 hover:text-black"
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              style={{ animationDelay: "750ms" }}
              className="animate-appear-y text-black/85 transition-colors duration-200 hover:-translate-y-0.5 hover:text-black"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="5" width="20" height="14" rx="4" />
                <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              style={{ animationDelay: "800ms" }}
              className="animate-appear-y text-black/85 transition-colors duration-200 hover:-translate-y-0.5 hover:text-black"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M8 11v5" />
                <path d="M8 8v.01" />
                <path d="M12 16v-5" />
                <path d="M16 16v-3a2 2 0 0 0-4 0" />
              </svg>
            </a>

            <a
              href="https://www.framer.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Framer"
              style={{ animationDelay: "850ms" }}
              className="animate-appear-y text-black/85 transition-colors duration-200 hover:-translate-y-0.5 hover:text-black"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 2h16v6.667h-8L4 2zm0 6.667h8l8 6.666H4V8.667zm0 6.666h8V22l-8-6.667z" />
              </svg>
            </a>

            <a
              href="mailto:hello@rohitkumar.dev"
              aria-label="Email"
              style={{ animationDelay: "900ms" }}
              className="animate-appear-y text-black/85 transition-colors duration-200 hover:-translate-y-0.5 hover:text-black"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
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
                {VENTURES.map((venture) => (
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
                          <span>Visit site</span>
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
                    href="mailto:hello@rohitkumar.dev?subject=Book%20a%20call"
                    className="group inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-[14px] font-medium tracking-[-0.02em] text-white selection:bg-white/25 selection:text-white transition-all duration-300 ease-out hover:opacity-85"
                  >
                    <span>Book a call</span>
                    <ArrowRightIcon />
                  </a>
                  <a
                    href="mailto:hello@rohitkumar.dev"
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
                    className="group relative flex h-[132px] flex-col items-center justify-center gap-2.5 rounded-[16px] border border-[#eeeeee] bg-[#fcfcfc] px-4 transition-colors duration-300 ease-out hover:border-black/20 hover:bg-white md:h-[126px] md:flex-row md:px-5"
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
                    <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-[7px]">
                      <Image
                        src={item.icon}
                        alt={`${item.name} icon`}
                        fill
                        sizes="28px"
                        className="object-contain"
                      />
                    </div>
                    <span className="text-center text-[15px] font-medium tracking-[-0.02em] text-black sm:text-[16px]">
                      {item.name}
                    </span>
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
