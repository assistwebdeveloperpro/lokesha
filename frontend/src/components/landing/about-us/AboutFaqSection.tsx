import { ChevronDown, HelpCircle } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const SECTION_TITLE = "Frequently Asked Questions";
const SECTION_SUBTITLE =
  "Quick answers to the things people ask us most about buying, renting and selling on Lokesha.";

const FAQS: FaqItem[] = [
  {
    question: "What is Lokesha?",
    answer:
      "Lokesha is a property platform where you can buy, rent and sell residential and commercial properties, plots, PGs and new projects in one place.",
  },
  {
    question: "Is it free to search for properties?",
    answer:
      "Yes. Browsing listings, saving properties and contacting owners is free for property seekers.",
  },
  {
    question: "How do I post my property?",
    answer:
      "Log in, click Post Property, fill in the property details, add photos and submit. Your listing goes live once it is reviewed.",
  },
  {
    question: "Do I have to pay brokerage?",
    answer:
      "When you connect directly with an owner there is no brokerage. Any charges are shown clearly before you proceed.",
  },
  {
    question: "Which cities does Lokesha cover?",
    answer:
      "We list properties across many cities, and new localities and projects are added every day. Use the city selector in the header to explore your city.",
  },
  {
    question: "How can I contact a property owner?",
    answer:
      "Open any listing and use the contact option to share your details. The owner or partner will get in touch with you directly.",
  },
  {
    question: "Can I save properties to view later?",
    answer:
      "Yes. Tap the save icon on any listing and find it later in your saved properties after logging in.",
  },
  {
    question: "Can I share a property with family or friends?",
    answer:
      "Every listing has a share option that gives you a short link, so you can send it over chat or social apps in one tap.",
  },
  {
    question: "Does Lokesha list new projects and PGs too?",
    answer:
      "Yes. Along with homes and commercial spaces, you can explore new projects, plots and lands, and PG or hostel options.",
  },
  {
    question: "How do I get help with my listing or search?",
    answer:
      "Reach out through the contact option in the header and our team will help you with any listing or search question.",
  },
];

const HALF = Math.ceil(FAQS.length / 2);
const FAQ_COLUMNS: { startIndex: number; items: FaqItem[] }[] = [
  { startIndex: 0, items: FAQS.slice(0, HALF) },
  { startIndex: HALF, items: FAQS.slice(HALF) },
];

export function AboutFaqSection() {
  return (
    <section
      aria-labelledby="about-faq-title"
      className="relative w-full overflow-hidden bg-linear-to-b from-white via-sky-10/100 to-white"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-64 w-130 -translate-x-1/2 rounded-full bg-sky-100/40 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto w-full max-w-360 px-3 py-10 sm:px-6 lg:px-8 lg:py-16">
        <header className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-medium font-semibold tracking-wide text-sky-700 uppercase">
            <HelpCircle className="h-4.5 w-4.5" aria-hidden />
            <span>
              FAQ<span className="lowercase text-sm">s</span>
            </span>
          </span>
          <h2
            id="about-faq-title"
            className="mt-4 text-2xl leading-tight font-bold text-navy-blue sm:text-3xl lg:text-4xl"
          >
            {SECTION_TITLE}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {SECTION_SUBTITLE}
          </p>
        </header>

        <div className="mt-10 grid items-start gap-4 lg:grid-cols-2 lg:gap-6">
          {FAQ_COLUMNS.map(({ startIndex, items }) => (
            <div key={startIndex} className="space-y-4">
              {items.map(({ question, answer }, index) => (
                <details
                  key={question}
                  className="group rounded-2xl bg-white shadow-sm shadow-slate-900/5 ring-1 ring-slate-200 transition open:shadow-lg open:shadow-sky-900/10 open:ring-sky-300"
                >
                  <summary className="flex cursor-pointer list-none items-center gap-3 p-4 marker:hidden sm:p-5 [&::-webkit-details-marker]:hidden">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-sky-700 transition group-open:bg-sky-200 group-open:text-sky-900">
                      {String(startIndex + index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-sm font-semibold text-navy-blue sm:text-base">
                      {question}
                    </span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-sky-500 transition-transform group-open:rotate-180"
                      aria-hidden
                    />
                  </summary>
                  <p className="border-t border-slate-100 px-4 pt-3 pb-4 pl-15 text-sm leading-relaxed text-slate-600 sm:px-5 sm:pb-5 sm:pl-16">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
