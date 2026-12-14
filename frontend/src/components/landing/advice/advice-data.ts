import type { LucideIcon } from "lucide-react";
import { Banknote, FileCheck2, Home, KeyRound, LineChart, Scale } from "lucide-react";

export type AdviceSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type AdviceGuide = {
  id: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  readMinutes: number;
  intro: string;
  points: string[];
  sections: AdviceSection[];
};

export const ADVICE_GUIDES: AdviceGuide[] = [
  {
    id: "buying",
    title: "Buying Guide",
    summary: "From shortlisting to possession, know every step before you commit.",
    icon: Home,
    readMinutes: 5,
    intro:
      "Buying a home is likely the biggest purchase you will make. A clear process helps you avoid costly surprises and choose a property you will be happy with for years.",
    points: [
      "Fix your budget including registration, stamp duty and maintenance.",
      "Visit the property at different times of the day before deciding.",
      "Verify the builder track record and project approvals.",
      "Negotiate on the all-in price, not just the base rate.",
    ],
    sections: [
      {
        heading: "Set a realistic budget",
        paragraphs: [
          "Your budget is more than the listed price. Add registration and stamp duty, brokerage if any, interiors, moving costs and monthly maintenance to get the true cost of ownership.",
        ],
        bullets: [
          "Keep your down payment ready before you start visiting properties.",
          "Plan a buffer of a few months of EMI as an emergency fund.",
          "Stamp duty differs by state, so check the current rate for your city.",
        ],
      },
      {
        heading: "Shortlist and visit",
        paragraphs: [
          "Compare localities on commute, schools, hospitals and daily needs. Visit your shortlisted homes more than once, at different times of the day, to judge noise, traffic, water supply and parking.",
        ],
        bullets: [
          "Check natural light, ventilation and seepage signs on walls.",
          "Talk to current residents about maintenance and society rules.",
          "Look at the exact unit you will buy, not only the sample flat.",
        ],
      },
      {
        heading: "Verify the builder and approvals",
        paragraphs: [
          "For an under-construction project, check the builder's past deliveries and the project's RERA registration. For a resale home, confirm the seller's ownership and any pending dues.",
        ],
      },
      {
        heading: "Negotiate and close",
        paragraphs: [
          "Negotiate on the all-in price, including parking, club membership and maintenance deposits. Once you agree, sign a sale agreement, arrange your loan, and complete registration.",
        ],
        bullets: [
          "Get every promise from the seller or builder in writing.",
          "Do a final walkthrough before taking possession.",
        ],
      },
    ],
  },
  {
    id: "renting",
    title: "Renting Guide",
    summary: "Rent smart with a clear agreement and no surprises at move-out.",
    icon: KeyRound,
    readMinutes: 4,
    intro:
      "Renting should be flexible and stress free. Knowing what to check and what to put in writing protects both tenants and owners.",
    points: [
      "Read the rent agreement fully, especially notice and lock-in terms.",
      "Keep the security deposit and its refund terms in writing.",
      "Click dated photos of the home at move-in.",
      "Confirm who pays maintenance, water and electricity.",
    ],
    sections: [
      {
        heading: "Choose the right home",
        paragraphs: [
          "Decide your budget, preferred area and commute first. A good rule is to keep rent within about a third of your monthly income so you stay comfortable.",
        ],
      },
      {
        heading: "Understand the agreement",
        paragraphs: [
          "The rent agreement is your main protection. Read every clause before signing and ask for changes if something is unclear.",
        ],
        bullets: [
          "Monthly rent, yearly increase and due date.",
          "Lock-in period and notice period for leaving.",
          "Security deposit amount and conditions for refund.",
          "Who handles repairs, maintenance and society charges.",
        ],
      },
      {
        heading: "Move in carefully",
        paragraphs: [
          "Inspect the home with the owner, note existing damage, and take dated photos and videos. Keep a signed inventory of furniture and fittings if the home is furnished.",
        ],
      },
      {
        heading: "Move out without disputes",
        paragraphs: [
          "Give notice as per the agreement, clear all dues, and do a joint inspection. Ask for the deposit refund in writing, along with any deductions explained.",
        ],
      },
    ],
  },
  {
    id: "loan",
    title: "Home Loan Tips",
    summary: "Get the right loan at the right rate with a smaller EMI burden.",
    icon: Banknote,
    readMinutes: 5,
    intro:
      "A home loan is a long commitment. Small differences in interest rate, fees and tenure add up to a large amount over the years, so compare before you choose.",
    points: [
      "Keep your credit score above 750 for better interest rates.",
      "Compare processing fees and prepayment charges across banks.",
      "Keep EMI under 40% of your monthly income.",
      "Choose a longer tenure only if you plan to prepay later.",
    ],
    sections: [
      {
        heading: "Know your eligibility",
        paragraphs: [
          "Lenders look at your income, existing loans, age and credit history. A higher credit score generally helps you get a lower interest rate.",
        ],
        bullets: [
          "Pay existing dues and credit card bills on time.",
          "Avoid applying to many lenders at once.",
          "Keep income and identity documents ready.",
        ],
      },
      {
        heading: "Compare offers properly",
        paragraphs: [
          "Do not look only at the headline rate. Compare processing fees, prepayment rules, insurance add-ons and whether the rate is floating or fixed.",
        ],
      },
      {
        heading: "Plan your EMI and tenure",
        paragraphs: [
          "A longer tenure lowers your EMI but increases the total interest you pay. Use our EMI calculator to see the trade-off, and try to keep your EMI under about 40% of your monthly income.",
        ],
      },
      {
        heading: "Prepay when you can",
        paragraphs: [
          "Part payments from bonuses or savings reduce your principal and can shorten the loan. Check with your lender for any charges before prepaying.",
        ],
      },
    ],
  },
  {
    id: "legal",
    title: "Legal & Registration",
    summary: "Protect your investment with the right documents and checks.",
    icon: Scale,
    readMinutes: 5,
    intro:
      "Most property disputes start with missed legal checks. A little diligence before you pay protects your money and your ownership.",
    points: [
      "Check the title deed and clear ownership history.",
      "Confirm RERA registration for under-construction projects.",
      "Ask for an encumbrance certificate and tax receipts.",
      "Register the sale deed within the stipulated time.",
    ],
    sections: [
      {
        heading: "Verify the title",
        paragraphs: [
          "The seller must have a clear and marketable title. Review the chain of previous ownership and make sure there are no pending disputes or claims on the property.",
        ],
        bullets: [
          "Ask for the original title deed and previous sale deeds.",
          "Get an encumbrance certificate to confirm there is no pending loan or lien.",
          "Consider a lawyer's legal opinion for high value purchases.",
        ],
      },
      {
        heading: "Check RERA and approvals",
        paragraphs: [
          "For new projects, confirm the project is registered with your state's RERA authority and has the required building and layout approvals.",
        ],
      },
      {
        heading: "Stamp duty and registration",
        paragraphs: [
          "Stamp duty and registration charges depend on your state and property value. The sale deed is legally complete only after it is registered at the sub-registrar office.",
        ],
      },
      {
        heading: "After the purchase",
        paragraphs: [
          "Transfer the property tax and utility connections to your name and keep certified copies of every document in a safe place.",
        ],
      },
    ],
  },
  {
    id: "documents",
    title: "Documents Checklist",
    summary: "Keep everything ready so your deal never gets stuck.",
    icon: FileCheck2,
    readMinutes: 3,
    intro:
      "Missing paperwork is one of the most common reasons deals get delayed. Use this checklist to stay prepared from the first visit to registration.",
    points: [
      "Identity and address proof of all parties.",
      "Sale agreement, title deed and approved plan.",
      "Latest property tax and utility bills.",
      "Society NOC and possession certificate, where applicable.",
    ],
    sections: [
      {
        heading: "Documents from the buyer",
        paragraphs: ["Keep these ready for the agreement, your loan and registration."],
        bullets: [
          "Identity proof and address proof.",
          "PAN card and passport size photographs.",
          "Income proof and bank statements, if taking a loan.",
        ],
      },
      {
        heading: "Documents from the seller",
        paragraphs: ["Ask the seller or builder for these before you pay a large amount."],
        bullets: [
          "Title deed and previous sale deeds.",
          "Approved building plan and completion or occupancy certificate.",
          "Latest property tax receipt and utility bills.",
          "No objection certificate from the society, where applicable.",
        ],
      },
      {
        heading: "For new projects",
        paragraphs: ["Along with the above, check these project level documents."],
        bullets: [
          "RERA registration number of the project.",
          "Allotment letter and builder buyer agreement.",
          "Payment receipts for every instalment you make.",
        ],
      },
    ],
  },
  {
    id: "market",
    title: "Market Insights",
    summary: "Read locality trends to pick the right area and the right time.",
    icon: LineChart,
    readMinutes: 4,
    intro:
      "Prices do not move the same way everywhere. Reading a few simple signals helps you choose the right locality and avoid overpaying.",
    points: [
      "Compare per sq ft rates across nearby localities.",
      "Look at upcoming metro, road and school developments.",
      "Check rental yield before buying for investment.",
      "Track how long similar listings take to sell.",
    ],
    sections: [
      {
        heading: "Compare prices per sq ft",
        paragraphs: [
          "The price per square foot is the easiest way to compare homes across projects and localities. Compare similar sized homes of similar age to get a fair picture.",
        ],
      },
      {
        heading: "Watch infrastructure",
        paragraphs: [
          "New metro lines, roads, schools and hospitals often lift demand for an area over time. Check official announcements and the stage of work, not only promises.",
        ],
      },
      {
        heading: "Think about rental yield",
        paragraphs: [
          "If you are buying to invest, divide the yearly rent by the property price to estimate your rental yield. Compare it with other localities before deciding.",
        ],
      },
      {
        heading: "Time your decision",
        paragraphs: [
          "Do not wait for a perfect moment. Focus on a home you can afford comfortably, in an area that suits your needs, and that you plan to hold for the long term.",
        ],
      },
    ],
  },
];

export const ADVICE_STEPS = [
  { title: "Set your budget", text: "Decide what you can spend and what EMI feels comfortable." },
  { title: "Shortlist wisely", text: "Compare localities, amenities and builder reputation." },
  { title: "Verify and visit", text: "Check documents and visit the property in person." },
  { title: "Close with confidence", text: "Finalise the agreement, loan and registration." },
];

export const ADVICE_BASE_PATH = "/advice";

export function getAdviceGuide(slug: string): AdviceGuide | undefined {
  return ADVICE_GUIDES.find((guide) => guide.id === slug);
}

export function getRelatedGuides(slug: string, limit = 3): AdviceGuide[] {
  return ADVICE_GUIDES.filter((guide) => guide.id !== slug).slice(0, limit);
}

export function buildAdviceGuideHref(slug: string): string {
  return `${ADVICE_BASE_PATH}/${slug}`;
}

export const ADVICE_GUIDE_SELECT_EVENT = "advice:select-guide";

export function buildAdviceGuideAnchorId(slug: string): string {
  return `advice-guide-${slug}`;
}
