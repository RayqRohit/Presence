import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PortfolioContent, { type TabId } from "@/components/PortfolioContent";

const TAB_SLUG_MAP: Record<string, TabId> = {
  ventures: "ventures",
  services: "services",
  clients: "clients",
  "tech-stack": "stack",
  connect: "connect",
};

const TAB_TITLE_MAP: Record<TabId, string> = {
  ventures: "Projects | Adrian Blake",
  services: "Services | Adrian Blake",
  clients: "Clients | Adrian Blake",
  stack: "Tech Stack | Adrian Blake",
  connect: "Connect | Adrian Blake",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tab: string }>;
}): Promise<Metadata> {
  const { tab } = await params;
  const tabId = TAB_SLUG_MAP[tab.toLowerCase()];
  if (!tabId) {
    return { title: "Adrian Blake | Portfolio" };
  }
  return { title: TAB_TITLE_MAP[tabId] };
}

export function generateStaticParams() {
  return Object.keys(TAB_SLUG_MAP).map((tab) => ({ tab }));
}

async function TabContent({ params }: { params: Promise<{ tab: string }> }) {
  const { tab } = await params;
  const tabId = TAB_SLUG_MAP[tab.toLowerCase()];

  if (!tabId) {
    notFound();
  }

  return <PortfolioContent initialTab={tabId} />;
}

export default function TabPage({
  params,
}: {
  params: Promise<{ tab: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-[#f9f9f9]" />}>
      <TabContent params={params} />
    </Suspense>
  );
}
