import { Suspense } from "react";
import { RewindTimeline } from "./RewindTimeline";
import { getRewindEntries } from "@/lib/rewind";
import { requireUser } from "@/lib/auth";

export const metadata = {
  title: "Rewind — Class of 2026",
  description:
    "A look back at the Fraser Class of 2026's four years — letters, photos, and memories from grade 9 to 12.",
};

async function RewindContent() {
  await requireUser();
  const entries = getRewindEntries();
  return <RewindTimeline entries={entries} />;
}

export default function RewindPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl px-4 py-16 text-sm text-zinc-500">
          Loading...
        </div>
      }
    >
      <RewindContent />
    </Suspense>
  );
}
