import { RequirementFormSection } from "./RequirementFormSection";
import { RequirementHeroSection } from "./RequirementHeroSection";
import { RequirementProcessSection } from "./RequirementProcessSection";

export function RequirementContent() {
  return (
    <>
      <RequirementHeroSection />
      <div className="relative w-full overflow-hidden py-10 lg:py-16">
        <div className="mx-auto grid w-full max-w-360 gap-6 px-3 sm:px-6 lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-8 lg:px-8">
          <RequirementProcessSection />
          <RequirementFormSection />
        </div>
      </div>
    </>
  );
}
