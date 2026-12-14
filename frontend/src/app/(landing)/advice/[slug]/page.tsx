import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/shared/layout/Header";
import { AdviceArticleContent } from "@/components/landing/advice/article/AdviceArticleContent";
import {
  ADVICE_GUIDES,
  buildAdviceGuideHref,
  getAdviceGuide,
} from "@/components/landing/advice/advice-data";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

type AdviceArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return ADVICE_GUIDES.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: AdviceArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getAdviceGuide(slug);
  if (!guide) return { title: "Guide not found | Lokesha", robots: { index: false } };

  return buildPageMetadata({
    title: `${guide.title} | Lokesha Advice`,
    ogTitle: guide.title,
    description: guide.intro,
    path: buildAdviceGuideHref(guide.id),
  });
}

export default async function AdviceArticlePage({ params }: AdviceArticlePageProps) {
  const { slug } = await params;
  const guide = getAdviceGuide(slug);
  if (!guide) notFound();

  return (
    <div className="flex min-h-full w-full flex-1 shrink-0 flex-col bg-white font-sans">
      <Header fixed />
      <main className="w-full flex-1">
        <AdviceArticleContent guide={guide} />
      </main>
    </div>
  );
}
