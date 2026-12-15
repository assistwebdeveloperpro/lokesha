import Header from "@/components/shared/layout/Header";
import { RequirementSkeleton } from "@/components/landing/requirement/RequirementSkeleton";

export default function RequirementLoading() {
  return (
    <div className="flex w-full flex-1 flex-col bg-white font-sans">
      <Header fixed />
      <main className="w-full flex-1">
        <RequirementSkeleton />
      </main>
    </div>
  );
}
