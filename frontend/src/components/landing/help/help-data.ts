import type { LucideIcon } from "lucide-react";
import { Building2, CreditCard, Search, UserCircle } from "lucide-react";

export type HelpCategoryId = "buyers" | "owners" | "plans" | "account";

export type HelpAccent = {
  iconBg: string;
  iconText: string;
  badge: string;
  openRing: string;
  glow: string;
};

export type HelpFaq = {
  question: string;
  answer: string;
};

export type HelpCategory = {
  id: HelpCategoryId;
  label: string;
  description: string;
  icon: LucideIcon;
  accent: HelpAccent;
  faqs: HelpFaq[];
};

export const HELP_CATEGORIES: HelpCategory[] = [
  {
    id: "buyers",
    label: "Buyers & Tenants",
    description: "Search, shortlist and contact owners.",
    icon: Search,
    accent: {
      iconBg: "bg-sky-100",
      iconText: "text-sky-600",
      badge: "bg-sky-50 text-sky-700",
      openRing: "open:ring-sky-300",
      glow: "from-sky-200/60",
    },
    faqs: [
      {
        question: "How do I search for a property?",
        answer:
          "Pick your city in the header or By city name search in the home page, choose Buy or Rent, and use the filters for budget, property type and locality.",
      },
      {
        question: "How can I contact an owner?",
        answer:
          "Open the listing and use the contact option to share your details. The owner will get in touch with you directly.",
      },
      {
        question: "How do I save a property for later?",
        answer:
          "Tap the save icon on any listing. Saved properties appear in your account under shortlisted properties.",
      },
      {
        question: "Can I share a listing with my family?",
        answer:
          "Yes. Every listing has a share option that gives you a short link to send over chat or social apps.",
      },
      {
        question: "Can I compare properties before deciding?",
        answer:
          "Shortlist the properties you like and review them side by side from your account to compare price, size and location.",
      },
    ],
  },
  {
    id: "owners",
    label: "Owners & Builders",
    description: "Post, edit and manage your listings.",
    icon: Building2,
    accent: {
      iconBg: "bg-emerald-100",
      iconText: "text-emerald-600",
      badge: "bg-emerald-50 text-emerald-700",
      openRing: "open:ring-emerald-300",
      glow: "from-emerald-200/60",
    },
    faqs: [
      {
        question: "How do I post my property?",
        answer:
          "Log in, click Post Property, fill in the details, add photos and submit. Your listing goes live after review.",
      },
      {
        question: "Why is my listing not visible yet?",
        answer:
          "New listings are reviewed before going live. If it takes longer than expected, contact our support team.",
      },
      {
        question: "How do I edit or remove my listing?",
        answer:
          "Go to Manage Properties from your profile menu, open the listing and choose edit or delete.",
      },
      {
        question: "What makes a listing get more enquiries?",
        answer:
          "Clear photos, an accurate price, a complete description and up-to-date details help buyers trust and respond to your listing.",
      },
      {
        question: "Can builders post multiple projects?",
        answer:
          "Yes. Builders can add and manage several projects and properties from the same account using Manage Properties.",
      },
    ],
  },
  {
    id: "plans",
    label: "Plans & Payments",
    description: "Subscriptions, invoices and refunds.",
    icon: CreditCard,
    accent: {
      iconBg: "bg-amber-100",
      iconText: "text-amber-600",
      badge: "bg-amber-50 text-amber-700",
      openRing: "open:ring-amber-300",
      glow: "from-amber-200/60",
    },
    faqs: [
      {
        question: "What does a subscription plan include?",
        answer:
          "Plans give you more listing visibility and lead access. Full details are shown on each plan before you pay.",
      },
      {
        question: "Where can I see my active subscriptions?",
        answer:
          "Open Manage Subscriptions from your profile menu to view plans, validity and usage.",
      },
      {
        question: "How do refunds work?",
        answer:
          "Eligible refunds are processed to the original payment method. Contact support with your payment details.",
      },
      {
        question: "Which payment methods are accepted?",
        answer:
          "You can pay securely online at checkout. The available payment options are shown before you confirm your purchase.",
      },
      {
        question: "What happens when my plan expires?",
        answer:
          "Your listings stay in your account, but plan benefits stop at expiry. Purchase a plan again to continue enjoying them.",
      },
    ],
  },
  {
    id: "account",
    label: "Account & Login",
    description: "Profile, password and verification.",
    icon: UserCircle,
    accent: {
      iconBg: "bg-violet-100",
      iconText: "text-violet-600",
      badge: "bg-violet-50 text-violet-700",
      openRing: "open:ring-violet-300",
      glow: "from-violet-200/60",
    },
    faqs: [
      {
        question: "How do I log in?",
        answer:
          "Use your registered mobile number or email and verify with the one-time password sent to you.",
      },
      {
        question: "How do I update my profile details?",
        answer: "Open My Profile from the header menu and edit your account details.",
      },
      {
        question: "I did not receive my OTP. What should I do?",
        answer:
          "Wait a minute and request a new code. Check that your number or email is correct and your inbox is not blocking messages.",
      },
      {
        question: "Can I change my registered email or mobile number?",
        answer:
          "You can update contact details from My Profile. A new number or email may need to be verified with an OTP.",
      },
      {
        question: "How do I keep my account secure?",
        answer:
          "Never share your OTP with anyone, log out on shared devices and contact support if you notice unusual activity.",
      },
    ],
  },
];
