import {
  AlertTriangle,
  BadgeCheck,
  Ban,
  BookOpen,
  CreditCard,
  FileSignature,
  Gavel,
  Handshake,
  Headphones,
  Home,
  KeyRound,
  Link2,
  Lock,
  MessageSquare,
  RefreshCw,
  Scale,
  ScrollText,
  Server,
  ShieldAlert,
  UserCheck,
  UserX,
  Users,
  Briefcase,
  CheckCircle2,
  Copyright,
} from "lucide-react";
import type { PolicySection } from "@/components/landing/privacy-policy/privacy-policy-data";

export const TERMS_LAST_UPDATED = "16 December 2026";
export const TERMS_CONTACT_EMAIL = "support@lokesha.com";
export const TERMS_WEBSITE = "lokesha.com";

export const TERMS_INTRO =
  "These Terms explain the rules for using Lokesha Realty: what you can expect from us, what we expect from you, and how we keep the platform safe and fair for everyone.";

export const TERMS_SECTIONS: PolicySection[] = [
  {
    id: "introduction",
    title: "Introduction and acceptance of terms",
    icon: ScrollText,
    blocks: [
      {
        type: "paragraph",
        text: 'Welcome to Lokesha Realty Platform.',
      },
      {
        type: "paragraph",
        text: "Lokesha Realty is a digital real estate platform that connects property owners, buyers, sellers, tenants, landlords, real estate agents, brokers, developers, and other property professionals through online property listings, search facilities, enquiries, marketing tools, and related real estate services.",
      },
      {
        type: "paragraph",
        text: 'These Terms and Conditions ("Terms") govern your access to and use of the Lokesha Realty website, mobile applications, software, features, services, and associated platforms (collectively, the "Services").',
      },
      {
        type: "paragraph",
        text: "By accessing, browsing, registering, posting a property listing, purchasing a subscription, contacting another user, or otherwise using the Platform, you acknowledge that you have read, understood, and agreed to these Terms and our Privacy Policy.",
      },
      {
        type: "callout",
        text: "If you do not agree with any provision of these Terms, you must stop using the Platform.",
      },
    ],
  },
  {
    id: "definitions",
    title: "Definitions",
    icon: BookOpen,
    blocks: [
      { type: "paragraph", text: "For the purposes of these Terms:" },
      {
        type: "list",
        items: [
          {
            label: "Platform",
            text: "The Lokesha Realty website, mobile application, and associated digital services.",
          },
          { label: "User", text: "Any individual or entity accessing or using the Platform." },
          {
            label: "Property Owner",
            text: "An individual or entity who owns a property and lists it for sale, rent, or lease.",
          },
          {
            label: "Buyer/Tenant",
            text: "A person searching for or enquiring about properties for purchase, rent, or lease.",
          },
          {
            label: "Real Estate Professional",
            text: "Real estate agents, brokers, developers, builders, property consultants, landlords, and other professionals offering real estate-related services.",
          },
          {
            label: "Listing",
            text: "Any property advertisement, description, photograph, video, pricing information, or other property-related content uploaded to the Platform.",
          },
          {
            label: "Paid Services",
            text: "Any subscription, listing promotion, featured advertisement, contact unlocking, lead generation, or other premium service offered by Lokesha Realty.",
          },
          {
            label: "Company",
            text: "The legal entity operating Lokesha Realty.",
          },
        ],
      },
    ],
  },
  {
    id: "eligibility",
    title: "Eligibility and account registration",
    icon: UserCheck,
    blocks: [
      {
        type: "list",
        items: [
          {
            text: "Users must be at least 18 years of age to register and use the Platform independently.",
          },
          {
            text: "Users agree to provide accurate, complete, and up-to-date information during registration and while using the Services.",
          },
          {
            text: "Users are responsible for maintaining the confidentiality of their login credentials, passwords, and account information.",
          },
          {
            text: "All activities performed through a registered account are the responsibility of the account holder.",
          },
          {
            text: "Users must not create accounts using false identities, misleading information, or another person's credentials without proper authorisation.",
          },
          {
            text: "Lokesha Realty reserves the right to suspend, restrict, or terminate accounts containing fraudulent, misleading, or unauthorised information.",
          },
        ],
      },
    ],
  },
  {
    id: "scope-of-services",
    title: "Scope of services",
    icon: Server,
    blocks: [
      {
        type: "paragraph",
        text: "Lokesha Realty provides an online platform for property discovery, advertising, marketing, and communication between individuals and real estate professionals. The Services may include:",
      },
      {
        type: "list",
        items: [
          { text: "Residential and commercial property listings." },
          { text: "Buying, selling, renting, and leasing advertisements." },
          { text: "Property search and filtering facilities." },
          { text: "Owner, buyer, tenant, and agent enquiries." },
          { text: "Contact information access and lead management." },
          { text: "Featured listings and promotional advertising." },
          { text: "Subscription-based services and premium features." },
          { text: "Real estate news, market information, and property-related resources." },
          { text: "Other real estate services that may be introduced from time to time." },
        ],
      },
      {
        type: "callout",
        text: "Lokesha Realty primarily acts as a technology and advertising intermediary connecting users. Unless expressly agreed otherwise in writing, Lokesha Realty is not a party to any property sale, purchase, rental, lease, brokerage, or other transaction between users.",
      },
    ],
  },
  {
    id: "property-listings",
    title: "Property listings and responsibilities",
    icon: Home,
    blocks: [
      {
        type: "list",
        items: [
          {
            text: "Users posting property listings must ensure that they have the legal right, authority, or permission to advertise the property.",
          },
          {
            text: "All listing information must be accurate, genuine, current, and not misleading.",
          },
          {
            text: "Property owners, agents, brokers, and developers are responsible for the accuracy of:",
            children: [
              "Property location and address",
              "Ownership and authorisation details",
              "Property specifications and measurements",
              "Pricing, rent, deposits, and other charges",
              "Photographs, videos, and descriptions",
              "Property availability and status",
              "Applicable approvals, registrations, and legal disclosures",
            ],
          },
          {
            text: "Users must promptly update or remove listings when a property is sold, rented, leased, withdrawn, or otherwise becomes unavailable.",
          },
          {
            text: "Duplicate, fraudulent, misleading, unauthorised, or deceptive listings are strictly prohibited.",
          },
          {
            text: "Lokesha Realty reserves the right to review, edit, reject, suspend, or remove any listing that violates these Terms or applicable laws.",
          },
          {
            text: "Listing owners and advertisers remain solely responsible for the content and representations made in their advertisements.",
          },
        ],
      },
    ],
  },
  {
    id: "buyers-and-tenants",
    title: "Responsibilities of buyers, tenants, and general users",
    icon: Users,
    blocks: [
      {
        type: "paragraph",
        text: "Users searching for properties or contacting property advertisers agree to:",
      },
      {
        type: "list",
        items: [
          { text: "Provide genuine and accurate contact information." },
          { text: "Use the Platform for lawful property-related purposes." },
          { text: "Communicate respectfully with property owners and professionals." },
          { text: "Avoid harassment, spam, threats, or misleading enquiries." },
          {
            text: "Not misuse or commercially exploit contact information obtained through the Platform.",
          },
          {
            text: "Independently verify property details before making financial or legal commitments.",
          },
          {
            text: "Not attempt to bypass subscription-based contact access or other Platform restrictions.",
          },
        ],
      },
      {
        type: "callout",
        text: "Viewing, saving, or enquiring about a property does not constitute a reservation, booking, agreement, or commitment to purchase or rent that property.",
      },
    ],
  },
  {
    id: "professionals",
    title: "Responsibilities of agents, brokers, developers, and property professionals",
    icon: Briefcase,
    blocks: [
      {
        type: "list",
        items: [
          { text: "Real estate professionals must provide genuine professional and business information." },
          {
            text: "Agents and brokers may advertise properties only when they have appropriate owner consent, a valid mandate, or other lawful authority.",
          },
          {
            text: "Professionals must not impersonate property owners, developers, or other agents.",
          },
          {
            text: "Property professionals must ensure that all listings, photographs, prices, and descriptions are accurate and updated.",
          },
          {
            text: "Enquiries and contact details obtained through Lokesha Realty must be used only for legitimate purposes connected with the relevant property or enquiry.",
          },
          {
            text: "Users must not harvest, export, sell, distribute, or misuse leads and contact information obtained through the Platform.",
          },
          {
            text: "Lokesha Realty is not responsible for disputes concerning brokerage fees, commissions, exclusivity arrangements, or agreements between agents, owners, buyers, and tenants.",
          },
        ],
      },
    ],
  },
  {
    id: "paid-services",
    title: "Paid services, subscriptions, and payments",
    icon: CreditCard,
    blocks: [
      {
        type: "paragraph",
        text: "Lokesha Realty may offer free and paid services to users and real estate professionals. Paid services may include:",
      },
      {
        type: "list",
        items: [
          { text: "Premium membership subscriptions." },
          { text: "Featured or promoted property listings." },
          { text: "Property visibility enhancement." },
          { text: "Contact unlocking facilities." },
          { text: "Lead generation and enquiry management." },
          { text: "Agent or professional verification features." },
          { text: "Other premium services introduced by Lokesha Realty." },
        ],
      },
      {
        type: "list",
        items: [
          {
            text: "Subscription charges, applicable taxes, validity periods, and service benefits will be displayed at the time of purchase.",
          },
          { text: "Payments may be processed through authorised third-party payment gateways." },
          {
            text: "Users agree to provide valid payment information and comply with the applicable payment gateway terms.",
          },
          {
            text: "Subscription benefits are personal to the registered account and cannot be transferred, resold, or shared without written permission from Lokesha Realty.",
          },
          {
            text: "Contact unlocking, listing promotion, and other paid feature usage may be treated as consumption of the purchased service.",
          },
          {
            text: "Refunds, cancellations, and subscription-related disputes are governed by the applicable Refund and Cancellation Policy.",
          },
          {
            text: "Lokesha Realty reserves the right to modify subscription plans, pricing, and paid service features. Changes will not retrospectively alter completed transactions except as permitted by applicable law.",
          },
        ],
      },
    ],
  },
  {
    id: "prohibited-activities",
    title: "Prohibited activities and platform misuse",
    icon: Ban,
    blocks: [
      { type: "paragraph", text: "Users must not:" },
      {
        type: "list",
        items: [
          { text: "Post fake, duplicate, fraudulent, or misleading property listings." },
          { text: "Impersonate another person, owner, agent, or organisation." },
          { text: "Use the Platform for unlawful activities or financial fraud." },
          { text: "Harass, threaten, abuse, or intimidate other users or employees." },
          { text: "Send unsolicited bulk messages or promotional communications." },
          {
            text: "Scrape, crawl, extract, or collect Platform data through automated tools without written authorisation.",
          },
          { text: "Attempt to bypass subscription restrictions or contact-masking mechanisms." },
          { text: "Circumvent Platform security features." },
          { text: "Manipulate listing visibility, search rankings, or promotional systems." },
          { text: "Upload malicious software, harmful files, or unauthorised content." },
          { text: "Use the Platform to distribute misleading advertisements or illegal material." },
          { text: "Interfere with the normal operation, security, or infrastructure of the Platform." },
        ],
      },
      {
        type: "paragraph",
        text: "Any violation may result in a warning, listing removal, restriction of features, account suspension, or permanent termination, depending on the nature and seriousness of the violation.",
      },
      {
        type: "paragraph",
        text: "Lokesha Realty may take appropriate legal action or report unlawful conduct to the relevant authorities where necessary.",
      },
    ],
  },
  {
    id: "verification-disclaimer",
    title: "Verification and property authenticity disclaimer",
    icon: BadgeCheck,
    blocks: [
      {
        type: "paragraph",
        text: "Lokesha Realty may undertake reasonable checks or verification procedures for certain property listings, users, agents, or developers. Such checks do not constitute a guarantee of property ownership, title, legal validity, physical condition, construction quality, approvals, or availability.",
      },
      {
        type: "paragraph",
        text: "Unless expressly stated otherwise for a particular service, Lokesha Realty does not guarantee that every listing or user has been independently verified.",
      },
      {
        type: "callout",
        text: "Users are strongly advised to conduct independent due diligence before proceeding with any property transaction.",
      },
      { type: "paragraph", text: "Due diligence may include:" },
      {
        type: "list",
        items: [
          { text: "Checking ownership and title documents." },
          { text: "Confirming the identity and authority of the seller or landlord." },
          { text: "Verifying applicable RERA registration." },
          { text: "Checking building approvals and occupancy certificates, where applicable." },
          { text: "Verifying property measurements, boundaries, and physical condition." },
          { text: "Checking outstanding loans, mortgages, disputes, and legal encumbrances." },
          { text: "Consulting qualified legal, financial, and real estate professionals." },
        ],
      },
      {
        type: "paragraph",
        text: "Subject to applicable law, Lokesha Realty is not responsible for losses arising from fraudulent listings, false representations, undisclosed property defects, or inaccurate information supplied by third parties.",
      },
    ],
  },
  {
    id: "rera-compliance",
    title: "RERA and legal compliance",
    icon: Scale,
    blocks: [
      {
        type: "list",
        items: [
          {
            text: "All users, agents, builders, and developers must comply with the Real Estate (Regulation and Development) Act, 2016 (RERA), applicable state RERA regulations, and other relevant laws.",
          },
          {
            text: "Where legally required, property listings and project advertisements must include valid RERA registration details.",
          },
          {
            text: "Agents and developers are responsible for obtaining and maintaining all necessary registrations, approvals, licences, and permissions.",
          },
          {
            text: "Lokesha Realty reserves the right to request supporting documents or remove listings that appear to violate applicable regulatory requirements.",
          },
          {
            text: "Users are responsible for ensuring that their activities and advertisements comply with all applicable laws.",
          },
        ],
      },
    ],
  },
  {
    id: "privacy-and-information",
    title: "Privacy and collection of information",
    icon: Lock,
    blocks: [
      {
        type: "paragraph",
        text: "Lokesha Realty may collect personal and non-personal information to operate, maintain, improve, and personalise its Services. Information collected may include:",
      },
      {
        type: "list",
        items: [
          { text: "Name and contact details." },
          { text: "Email address and mobile number." },
          { text: "Account and registration information." },
          { text: "Property preferences and search history." },
          { text: "Property listing information." },
          { text: "Location information, where permitted." },
          { text: "Device, browser, IP address, and usage information." },
          { text: "Payment and subscription transaction information." },
        ],
      },
      {
        type: "paragraph",
        text: "Information may be collected through registration forms, cookies, analytics tools, communication systems, and other technologies.",
      },
      {
        type: "paragraph",
        text: "User information may be shared with relevant property owners, agents, developers, service providers, payment gateways, or other parties where necessary to provide requested Services and in accordance with applicable privacy laws.",
      },
      {
        type: "paragraph",
        text: "Lokesha Realty handles personal information in accordance with its Privacy Policy and applicable Indian data protection laws. Users may contact Lokesha Realty for privacy-related requests, including requests to access, correct, or delete personal information.",
      },
    ],
  },
  {
    id: "communication-consent",
    title: "Communication and contact consent",
    icon: MessageSquare,
    blocks: [
      {
        type: "paragraph",
        text: "By registering or submitting an enquiry, users may receive service-related communications through telephone calls, SMS, email, WhatsApp, or other communication channels, subject to applicable law and consent requirements. Such communications may include:",
      },
      {
        type: "list",
        items: [
          { text: "Account verification messages." },
          { text: "Property enquiry responses." },
          { text: "Listing updates and notifications." },
          { text: "Subscription and payment information." },
          { text: "Service announcements." },
          { text: "Promotional communications, where permitted." },
        ],
      },
      {
        type: "paragraph",
        text: "Users may opt out of promotional communications through the available communication preferences or by contacting Lokesha Realty.",
      },
      {
        type: "paragraph",
        text: "Where a user submits an enquiry to a property owner, agent, or developer, the relevant contact information and enquiry details may be shared with the intended recipient to facilitate communication.",
      },
      {
        type: "paragraph",
        text: "Communications may be recorded or monitored where permitted by law and where appropriate notice or consent has been obtained.",
      },
    ],
  },
  {
    id: "user-content-ip",
    title: "User-generated content and intellectual property",
    icon: Copyright,
    blocks: [
      {
        type: "list",
        items: [
          {
            text: "Users retain responsibility for the content, photographs, videos, descriptions, and other materials they upload to the Platform.",
          },
          {
            text: "By submitting content, users confirm that they own the content or possess the necessary rights and permissions to publish it.",
          },
          {
            text: "Users grant Lokesha Realty a non-exclusive, royalty-free licence to host, display, reproduce, distribute, and promote submitted content for operating, marketing, and improving the Services.",
          },
          {
            text: "This licence remains effective for as long as reasonably necessary for these purposes, subject to applicable law and the user's rights.",
          },
          {
            text: "All intellectual property rights relating to the Platform, including its branding, logo, design, software, interface, content, and technology, belong to Lokesha Realty or its licensors.",
          },
          {
            text: "Users must not reproduce, copy, modify, distribute, or commercially exploit Platform content without prior written permission.",
          },
          {
            text: "Verified copyright or intellectual property rights holders may submit complaints through the official Lokesha Realty support channels.",
          },
        ],
      },
    ],
  },
  {
    id: "third-party",
    title: "Third-party websites and services",
    icon: Link2,
    blocks: [
      {
        type: "paragraph",
        text: "The Platform may contain links, integrations, advertisements, or services provided by third parties, including payment gateways, analytics providers, mapping services, and external websites.",
      },
      {
        type: "paragraph",
        text: "Lokesha Realty does not control or guarantee the accuracy, security, availability, or practices of such third-party services.",
      },
      {
        type: "paragraph",
        text: "Users access third-party services at their own discretion and subject to the applicable third-party terms and policies.",
      },
    ],
  },
  {
    id: "availability",
    title: "Platform availability and modifications",
    icon: RefreshCw,
    blocks: [
      {
        type: "paragraph",
        text: "Lokesha Realty endeavours to maintain the availability and proper functioning of the Platform. However, uninterrupted or error-free access cannot be guaranteed.",
      },
      {
        type: "paragraph",
        text: "Services may occasionally be suspended due to maintenance, technical issues, security concerns, upgrades, or circumstances beyond our reasonable control.",
      },
      {
        type: "paragraph",
        text: "Lokesha Realty reserves the right to add, modify, discontinue, or restrict any feature or service, subject to applicable law and contractual obligations.",
      },
    ],
  },
  {
    id: "suspension-termination",
    title: "Account suspension and termination",
    icon: UserX,
    blocks: [
      {
        type: "paragraph",
        text: "Lokesha Realty reserves the right to suspend, restrict, or permanently terminate any account that:",
      },
      {
        type: "list",
        items: [
          { text: "Violates these Terms." },
          { text: "Provides false or misleading information." },
          { text: "Engages in fraudulent or unlawful activities." },
          { text: "Misuses paid services or payment systems." },
          { text: "Harasses other users or Platform representatives." },
          { text: "Attempts unauthorised access or data extraction." },
          { text: "Repeatedly violates Platform policies." },
        ],
      },
      {
        type: "paragraph",
        text: "Where reasonably appropriate, Lokesha Realty may provide notice or an opportunity to respond before taking action. In cases involving serious fraud, security threats, or legal requirements, immediate action may be taken without prior notice.",
      },
      {
        type: "paragraph",
        text: "Refund eligibility following suspension or termination is determined in accordance with the applicable Refund and Cancellation Policy and applicable law.",
      },
      {
        type: "paragraph",
        text: "Users may request account deletion through the available account settings or by contacting the Company. Certain information may be retained where required by law, for legitimate business purposes, or to resolve disputes and enforce legal rights.",
      },
    ],
  },
  {
    id: "disclaimer",
    title: "Disclaimer of warranties",
    icon: AlertTriangle,
    blocks: [
      {
        type: "paragraph",
        text: 'The Platform and its Services are provided on an "as available" and "as is" basis to the extent permitted by law. Lokesha Realty does not guarantee:',
      },
      {
        type: "list",
        items: [
          { text: "The accuracy or completeness of third-party property listings." },
          { text: "The authenticity or legal ownership of advertised properties." },
          { text: "The availability of any particular property." },
          { text: "The financial or legal suitability of a property." },
          { text: "The successful completion of any property transaction." },
          { text: "The conduct, reliability, or credibility of other users." },
          { text: "The uninterrupted or error-free functioning of the Platform." },
        ],
      },
      {
        type: "callout",
        text: "Property information, market trends, pricing insights, and educational content on the Platform are for general information only and are not legal, financial, investment, or professional advice.",
      },
    ],
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of liability",
    icon: ShieldAlert,
    blocks: [
      {
        type: "paragraph",
        text: "To the maximum extent permitted by applicable law, Lokesha Realty is not liable for indirect, incidental, special, punitive, or consequential losses arising from the use of the Platform. This includes losses relating to:",
      },
      {
        type: "list",
        items: [
          { text: "Incorrect or misleading third-party property listings." },
          { text: "Fraudulent conduct by users." },
          { text: "Disputes between buyers, sellers, landlords, tenants, and agents." },
          { text: "Failed property transactions." },
          { text: "Loss of business opportunities or expected profits." },
          { text: "Unauthorised access or technical interruptions beyond reasonable control." },
          { text: "Actions or omissions of third-party service providers." },
        ],
      },
      {
        type: "paragraph",
        text: "Nothing in these Terms excludes or limits any liability that cannot legally be excluded or limited under applicable law, including liability arising from fraud or wilful misconduct.",
      },
    ],
  },
  {
    id: "indemnification",
    title: "Indemnification",
    icon: Handshake,
    blocks: [
      {
        type: "paragraph",
        text: "Users agree to indemnify and hold harmless Lokesha Realty, its owners, directors, employees, affiliates, and service providers against claims, losses, liabilities, damages, and reasonable expenses arising from:",
      },
      {
        type: "list",
        items: [
          { text: "Violation of these Terms." },
          { text: "False or misleading information provided by the user." },
          { text: "Unauthorised property advertisements." },
          { text: "Infringement of third-party intellectual property rights." },
          { text: "Fraudulent, unlawful, or abusive conduct." },
          { text: "Breach of applicable laws or regulations." },
        ],
      },
      {
        type: "paragraph",
        text: "This provision applies to the extent permitted by applicable law.",
      },
    ],
  },
  {
    id: "governing-law",
    title: "Governing law and dispute resolution",
    icon: Gavel,
    blocks: [
      {
        type: "list",
        items: [
          {
            text: "These Terms are governed by and interpreted in accordance with the laws of India.",
          },
          {
            text: "Any dispute arising out of or relating to the use of Lokesha Realty will first be addressed through good-faith discussions between the parties.",
          },
          {
            text: "If the dispute cannot be resolved amicably, it will be referred to the competent courts having jurisdiction over the registered office of the Company, subject to applicable law.",
          },
          {
            text: "Where the parties mutually agree to arbitration, it will be conducted in accordance with the Arbitration and Conciliation Act, 1996, as amended.",
          },
        ],
      },
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    icon: FileSignature,
    blocks: [
      {
        type: "paragraph",
        text: "Lokesha Realty reserves the right to modify, update, or replace these Terms from time to time. Any revised Terms will be published on the Platform with an updated revision date.",
      },
      {
        type: "paragraph",
        text: "Users are encouraged to review these Terms periodically. Continued use of the Platform after changes become effective constitutes acceptance of the revised Terms, to the extent permitted by applicable law.",
      },
    ],
  },
  {
    id: "contact",
    title: "Grievance redressal and customer support",
    icon: Headphones,
    blocks: [
      {
        type: "paragraph",
        text: "For questions, complaints, disputes, or concerns relating to these Terms, Platform services, listings, or privacy, you may contact Lokesha Realty through its official support channels.",
      },
      {
        type: "list",
        items: [
          { label: "Platform", text: "Lokesha Realty" },
          { label: "Email", text: TERMS_CONTACT_EMAIL },
          { label: "Website", text: TERMS_WEBSITE },
        ],
      },
      {
        type: "paragraph",
        text: "Lokesha Realty will endeavour to review and respond to complaints within a reasonable period, in accordance with applicable laws and regulations.",
      },
    ],
  },
  {
    id: "general-provisions",
    title: "General provisions",
    icon: KeyRound,
    blocks: [
      {
        type: "list",
        items: [
          {
            text: "If any provision of these Terms is held invalid or unenforceable, the remaining provisions continue to remain effective.",
          },
          {
            text: "Failure by Lokesha Realty to enforce any provision does not constitute a waiver of its rights.",
          },
          {
            text: "These Terms, together with the Privacy Policy and other applicable Platform policies, constitute the agreement governing the use of Lokesha Realty.",
          },
          {
            text: "Users may not transfer their rights or obligations under these Terms without prior written consent from Lokesha Realty.",
          },
          {
            text: "Lokesha Realty may transfer or assign its rights and obligations in connection with a merger, restructuring, acquisition, or business transfer, subject to applicable law.",
          },
        ],
      },
    ],
  },
  {
    id: "final-acceptance",
    title: "Final acceptance",
    icon: CheckCircle2,
    blocks: [
      {
        type: "paragraph",
        text: "By accessing, registering, browsing, listing properties, purchasing subscriptions, or using any service provided by Lokesha Realty, you acknowledge that you have read, understood, and agreed to these Terms and Conditions.",
      },
      { type: "callout", text: "Thank you for choosing Lokesha Realty." },
    ],
  },
];
