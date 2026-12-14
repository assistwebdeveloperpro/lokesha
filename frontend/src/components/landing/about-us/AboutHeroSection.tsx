import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

const HERO_IMAGE_SRC = "/assets/images/banner-images/about-us-image.png";
const REVIEWS_IMAGE_SRC = "/assets/images/banner-images/about-us-positive-review-img.png";

const HERO_STATS = [
  { value: "200+", label: "New listings every day" },
  { value: "0%", label: "Brokerage on owner deals" },
  { value: "All", label: "Major cities covered" },
];

export function AboutHeroSection() {
  return (
    <section
      aria-labelledby="about-hero-title"
      className="relative overflow-hidden bg-linear-to-br from-sky-50 via-white to-sky-100"
    >
      <div
        className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-sky-200/50 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto grid w-full max-w-360 items-center gap-12 px-3 py-14 sm:px-6 sm:py-16 lg:grid-cols-[6fr_5fr] lg:gap-16 lg:px-8 lg:py-24">
        <div className="relative mx-auto w-full max-w-sm pt-6 pb-10 lg:max-w-xl">
          <div
            className="absolute top-0 left-0 h-[88%] w-[88%] rounded-t-[999px] rounded-b-3xl border-2 border-sky-300"
            aria-hidden
          />
          <div className="relative ml-auto w-[88%] overflow-hidden rounded-t-[999px] rounded-b-3xl shadow-2xl shadow-slate-900/20">
            <Image
              src={HERO_IMAGE_SRC}
              alt="City skyline with residential towers surrounded by greenery"
              width={570}
              height={591}
              priority
              sizes="(min-width: 1024px) 40vw, 80vw"
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="absolute right-0 bottom-0 w-[70%] overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-900/20 ring-1 ring-slate-100">
            <Image
              src={REVIEWS_IMAGE_SRC}
              alt="Happy customers sharing positive reviews"
              width={1493}
              height={640}
              sizes="(min-width: 1024px) 20vw, 60vw"
              className="h-auto w-full"
            />
          </div>
        </div>

        <div>
          <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold tracking-wide text-sky-700 uppercase">
            About Lokesha
          </span>
          <h1
            id="about-hero-title"
            className="mt-4 text-3xl leading-tight font-bold text-navy-blue sm:text-4xl lg:text-5xl"
          >
            Making property search <span className="text-sky-500">simple, honest</span> and
            personal
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Lokesha connects buyers, tenants and owners in cities across the country. We believe
            finding a home or a business space should feel exciting, not exhausting, so we keep
            every step clear, direct and free of unnecessary middlemen.
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
            {HERO_STATS.map(({ value, label }) => (
              <div
                key={label}
                className="rounded-2xl bg-white p-3 shadow-md shadow-slate-900/5 ring-1 ring-sky-100 sm:p-4"
              >
                <dt className="text-2xl font-bold text-sky-500 sm:text-3xl">{value}</dt>
                <dd className="mt-1 text-xs leading-snug text-slate-600 sm:text-sm">{label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r-navy-blue px-5 py-2.5 text-sm font-semibold text-white shadow-md"
            >
              Explore properties
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/post-property"
              className="group inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-sky-500 to-sky-400 py-2 pr-5 pl-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:from-sky-600 hover:to-sky-500 hover:shadow-sky-500/40"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/25 transition group-hover:rotate-90">
                <Plus className="h-4 w-4" aria-hidden />
              </span>
              Post your property
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
