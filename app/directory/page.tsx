import { Suspense } from "react";
import { DirectoryClient } from "@/components/DirectoryClient";
import { DirectoryGridSkeleton } from "@/components/loading";
import { requireUser } from "@/lib/auth";
import { getDirectoryPage } from "@/lib/data/directory";

export const metadata = {
  title: "Directory — Class of 2026",
  description:
    "Browse the Fraser Class of 2026 — photos, quotes, and where each grad is headed next.",
  robots: { index: false },
};

async function DirectoryContent() {
  await requireUser();
  const { entries, nextCursor } = await getDirectoryPage();
  return (
    <DirectoryClient initialEntries={entries} initialCursor={nextCursor} />
  );
}

export default function DirectoryPage() {
  return (
    <Suspense fallback={<DirectoryGridSkeleton />}>
      <DirectoryContent />
    </Suspense>
  );
}
