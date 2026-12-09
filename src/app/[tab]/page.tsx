import { Suspense } from "react";
import { notFound } from "next/navigation";
import PortfolioContent, { type TabId } from "@/components/PortfolioContent";

const TAB_SLUG_MAP: Record<string, TabId> = {
  ventures: "ventures",
  services: "services",
  clients: "clients",
  "tech-stack": "stack",
  connect: "connect",
};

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
