import type { AdviceGuide } from "../advice-data";
import { AdviceCtaSection } from "../AdviceCtaSection";
import { AdviceArticleBodySection } from "./AdviceArticleBodySection";
import { AdviceArticleHeroSection } from "./AdviceArticleHeroSection";
import { AdviceRelatedGuidesSection } from "./AdviceRelatedGuidesSection";

type AdviceArticleContentProps = {
  guide: AdviceGuide;
};

export function AdviceArticleContent({ guide }: AdviceArticleContentProps) {
  return (
    <>
      <AdviceArticleHeroSection guide={guide} />
      <AdviceArticleBodySection guide={guide} />
      <AdviceRelatedGuidesSection currentSlug={guide.id} />
      <div className="bg-sky-50 pt-10 lg:pt-16">
        <AdviceCtaSection />
      </div>
    </>
  );
}
