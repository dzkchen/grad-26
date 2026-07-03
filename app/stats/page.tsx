import { Suspense } from "react";
import { getStatsAggregates } from "@/lib/data/stats";
import { StatsView } from "@/components/stats/StatsView";
import { StatsSkeleton } from "@/components/loading";
import { requireUser } from "@/lib/auth";

export const metadata = {
  title: "Stats — Class of 2026",
  description:
    "Aggregated senior-survey results for the Fraser Class of 2026 — the class by the numbers.",
};

async function StatsContent() {
  await requireUser();
  const data = await getStatsAggregates();
  return <StatsView data={data} />;
}

export default function StatsPage() {
  return (
    <Suspense fallback={<StatsSkeleton />}>
      <StatsContent />
    </Suspense>
  );
}
