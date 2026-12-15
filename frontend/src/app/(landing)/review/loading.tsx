import Header from "@/components/shared/layout/Header";
import { ReviewSkeleton } from "@/components/landing/review/ReviewSkeleton";

export default function ReviewLoading() {
  return (
    <div className="flex w-full flex-1 flex-col bg-white font-sans">
      <Header fixed />
      <main className="w-full flex-1">
        <ReviewSkeleton />
      </main>
    </div>
  );
}
