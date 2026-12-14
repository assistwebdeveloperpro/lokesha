import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const VISION_IMAGE_SRC = "/assets/images/banner-images/about-us-vision-section-banner.png";

const VISION_POINTS = [
  "Every listing is easy to read, easy to compare and easy to act on.",
  "Owners and seekers talk directly, so deals stay fast and transparent.",
  "Homes, offices, plots, PGs and new projects all live in one place.",
  "Tools like saved properties, share and brochures keep your search organised.",
];

export function AboutVisionSection() {
  return (
    <section aria-labelledby="about-vision-title" className="w-full bg-sky-50/60">
      <div className="mx-auto grid w-full max-w-360 items-center gap-10 px-3 py-10 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-16">
        <div className="mx-auto w-full max-w-lg lg:order-2 lg:max-w-none">
          <Image
            src={VISION_IMAGE_SRC}
            alt="Modern apartment building and office interiors listed on Lokesha"
            width={1024}
            height={1024}
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="h-auto w-full rounded-3xl object-cover"
          />
        </div>

        <div className="lg:order-1">
          <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold tracking-wide text-sky-700 uppercase shadow-sm">
            Our vision
          </span>
          <h2
            id="about-vision-title"
            className="mt-4 text-2xl leading-tight font-bold text-navy-blue sm:text-3xl lg:text-4xl"
          >
            A property platform people actually <span className="text-sky-500">trust</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            We started Lokesha to remove the confusion from real estate. Our vision is a market
            where anyone can discover verified-looking, well-presented properties and reach the
            right person in a single tap.
          </p>

          <ul className="mt-6 space-y-3">
            {VISION_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 fill-sky-500/20 text-sky-500"
                  aria-hidden
                />
                <span className="text-sm leading-relaxed text-slate-700 sm:text-base">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
