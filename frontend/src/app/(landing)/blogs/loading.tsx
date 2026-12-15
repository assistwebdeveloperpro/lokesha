import Header from "@/components/shared/layout/Header";
import { BlogsSkeleton } from "@/components/landing/blogs/BlogsSkeleton";

export default function BlogsLoading() {
  return (
    <div className="flex w-full flex-1 flex-col bg-white font-sans">
      <Header fixed />
      <main className="flex w-full flex-1 flex-col">
        <BlogsSkeleton />
      </main>
    </div>
  );
}
