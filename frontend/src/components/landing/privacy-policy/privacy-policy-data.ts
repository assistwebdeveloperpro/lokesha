import {
  BarChart3,
  Baby,
  Cookie,
  Database,
  FileEdit,
  Lock,
  Mail,
  Share2,
  Timer,
  Trash2,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

export const PRIVACY_LAST_UPDATED = "15 December 2026";
export const PRIVACY_CONTACT_EMAIL = "support@lokesha.com";

export type PolicyListItem = {
  label?: string;
  text: string;
  children?: string[];
};

export type PolicyBlock =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: PolicyListItem[] }
  | { type: "callout"; text: string };

export type PolicySection = {
  id: string;
  title: string;
  icon: LucideIcon;
  blocks: PolicyBlock[];
};

export const PRIVACY_INTRO =
  "We value your privacy and are committed to keeping your information secure. This policy explains what we collect, why we collect it, and the choices you have.";

export const PRIVACY_SECTIONS: PolicySection[] = [
  {
    id: "who-we-are",
    title: "Who processes your data",
    icon: Users,
    blocks: [
      {
        type: "paragraph",
        text: 'Lokesha is owned and operated by Magesture Technologies LLP, a limited liability partnership registered in India. This policy applies to the Lokesha website (Lokesha.com) and the Lokesha app for Android and iOS (together, the "Platform").',
      },
      {
        type: "callout",
        text: `For privacy and grievance queries, write to ${PRIVACY_CONTACT_EMAIL}.`,
      },
    ],
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    icon: Database,
    blocks: [
      { type: "paragraph", text: "We collect the following information:" },
      {
        type: "list",
        items: [
          {
            label: "Account information",
            text: "Your phone number (verified by a one-time code) and, if you sign in with Google or Apple, the name and email address from that account.",
          },
          {
            label: "Profile information",
            text: "Your name, city, and a verified email address or phone number, which we ask for after you first log in. You can review and change these on your profile.",
          },
          {
            label: "Listing content",
            text: "Anything you include in an ad you post, such as the title, price, description, location, category-specific details, and the photos and videos you upload. In the app, we only access the photos or videos you pick from your device's library. We do not browse the rest of your library.",
          },
          {
            label: "Activity on the Platform",
            text: "The listings you view or favourite, messages you send and receive through Lokesha's messaging feature, contact details you unlock, saved searches, and property requirements you post (including whether you agreed to let us share your number with matching owners).",
          },
          {
            label: "Purchases",
            text: "What you bought (for example, contact-unlock credits or a subscription), the amount, and whether the payment succeeded. Card, UPI and bank details are entered directly with our payment processor, Razorpay. We never receive or store them.",
          },
          {
            label: "Device and notification data",
            text: "If you allow notifications in the app, a push notification token for your device, so we can alert you about new messages and activity on your listings. We also record whether you are using a desktop, mobile browser, tablet or the app.",
          },
          {
            label: "Technical data",
            text: "Your IP address, the page you first arrived on, and the pages or screens you visit during that session, to investigate abuse and understand how people use the Platform. We derive an approximate city, region and country from your IP address using a local lookup database. This is a coarse estimate used for our internal reporting and, if you have not chosen a city for your profile, to suggest one when we ask, or to set one if you skip the question. You can change it at any time. It is never used to choose what you see on the home page.",
          },
          {
            label: "Advertising attribution",
            text: "If you reach Lokesha by clicking one of our Google ads, we store the ad click identifier and the campaign source with your account, so we can tell which ads lead to sign-ups, listings and purchases.",
          },
          {
            label: "Location data",
            text: 'Precise location is collected only if you tap "Auto-detect my current location" or drop a pin on the map while posting an ad. Your device asks for your permission first. If you agree, your coordinates are sent to our servers and then to Google\'s mapping services, solely to work out the city and area (and, for an ad, to show its location). We do not track your location in the background.',
          },
        ],
      },
    ],
  },
  {
    id: "how-we-use-information",
    title: "How we use this information",
    icon: BarChart3,
    blocks: [
      { type: "paragraph", text: "We use the information above to:" },
      {
        type: "list",
        items: [
          { text: "Create your account, authenticate you and keep your account secure." },
          { text: "Show you listings relevant to your city." },
          { text: "Display your listings to other users and let them contact you about them." },
          {
            text: "Deliver messages between users, and maintain your favourites, saved searches and history.",
          },
          {
            text: "Send you notifications (in-app, push, SMS, WhatsApp or email) about your account, listings, messages, matching properties and purchases.",
          },
          {
            text: "Process payments and keep records of them, including for tax and accounting purposes.",
          },
          {
            text: "Occasionally tell you about paid features for your own listings, such as Boost. To stop these messages, contact us.",
          },
          { text: "Understand how the Platform is used and measure how well our advertising works." },
          {
            text: "Ask how posting an ad went and keep your answer, with the ad it relates to, to improve the posting form. We contact you about it only if you tick the box that allows it.",
          },
          {
            text: "Moderate content, prevent fraud and abuse, and enforce our Terms of Service.",
          },
        ],
      },
    ],
  },
  {
    id: "who-we-share-with",
    title: "Who we share it with",
    icon: Share2,
    blocks: [
      {
        type: "callout",
        text: "We do not sell your personal information. We share it only as described below.",
      },
      {
        type: "list",
        items: [
          {
            label: "Other users",
            text: "Your listings are public. Your name and the contact details you choose to share become visible to another user once you message each other about a listing, or once they unlock your listing's contact details.",
          },
          {
            label: "Owners of ads you show interest in",
            text: "When you open an ad while logged in, or save or message about it, its owner is notified and can see your name. If your mobile number is verified, the owner can also see it and call you when their ad is featured, or when they choose to unlock it, for 30 days after you showed interest. You can turn this off at any time in your profile (Who can call you), and we will stop showing your number to owners immediately.",
          },
          {
            label: "Service providers",
            text: "These providers run parts of the Platform for us and use your data only for that purpose:",
            children: [
              "Cloud hosting and database",
              "Photo and video storage and delivery",
              "Payments (Razorpay)",
              "Sign-in (Google, Apple)",
              "One-time codes, SMS and WhatsApp messages",
              "Email",
              "Push notifications",
              "Maps and location lookup (Google Maps Platform)",
            ],
          },
          {
            label: "Advertising and analytics (Google)",
            text: "When you sign up, post an ad or make a purchase after clicking one of our Google ads, we send Google Ads the ad click identifier together with your email address and/or phone number in hashed (one-way encrypted) form, so Google can attribute that result to the ad. On iOS, we do this only if you allow tracking when the app asks. See also the Cookies section below.",
          },
          {
            label: "Legal and safety",
            text: "Where required by law, court order or a government authority, or to protect the rights and safety of our users and the Platform.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "Some of these providers may process data outside India. When they do, it is under their own security and privacy commitments.",
      },
    ],
  },
  {
    id: "cookies",
    title: "Cookies, analytics and advertising",
    icon: Cookie,
    blocks: [
      {
        type: "paragraph",
        text: "On the website, we use a session cookie to keep you signed in and a cookie that remembers the city you last browsed. The website also loads Google Tag Manager, which runs Google's analytics and advertising measurement tags (Google Analytics and Google Ads). These may set cookies that measure visits and link a sign-up or purchase back to the ad that led to it.",
      },
      {
        type: "paragraph",
        text: "You can block or delete cookies in your browser settings. The Platform keeps working without them, although you will need to sign in again.",
      },
      {
        type: "paragraph",
        text: "In the apps, your session is stored securely on your device instead of in a cookie. The apps do not use your device's advertising ID.",
      },
    ],
  },
  {
    id: "data-retention",
    title: "Data retention",
    icon: Timer,
    blocks: [
      {
        type: "paragraph",
        text: "We keep your account and listing data for as long as your account is active. Listings expire automatically after their posting period, and you can deactivate a listing yourself at any time from My listings.",
      },
      {
        type: "paragraph",
        text: "When you delete your account, we remove your personal details as described in the next section. Payment records are kept for as long as tax and accounting law requires.",
      },
    ],
  },
  {
    id: "deleting-your-data",
    title: "Deleting your data or account",
    icon: Trash2,
    blocks: [
      { type: "subheading", text: "Deleting some of your data (keeping your account)" },
      {
        type: "list",
        items: [
          {
            label: "Listing photos and videos",
            text: "Open My listings, choose Edit on the ad, and remove the photo or video. The file is deleted from our storage.",
          },
          {
            label: "Favourites",
            text: "Tap the heart on a saved listing again to remove it.",
          },
          {
            label: "Messages",
            text: 'Press and hold (app) or use the delete option (website) on a message you sent. The other person then sees "This message was deleted". We keep the original text for moderation and safety reviews.',
          },
          {
            label: "Listings",
            text: "Deactivate an ad from My listings to take it offline. Its details are kept so you can reactivate it, but it is removed from public view.",
          },
          {
            label: "Anything else",
            text: `For example, your page-visit history or a specific message. Email ${PRIVACY_CONTACT_EMAIL} from the email address (or mentioning the phone number) on your account, and tell us what you want deleted.`,
          },
        ],
      },
      { type: "subheading", text: "Deleting your whole account" },
      { type: "paragraph", text: "You can delete your Lokesha account at any time:" },
      {
        type: "list",
        items: [
          {
            label: "On the website",
            text: 'Sign in, open your profile, and choose "Deactivate account".',
          },
          {
            label: "By email",
            text: `If you can no longer sign in, write to ${PRIVACY_CONTACT_EMAIL} from the email address (or mentioning the phone number) on your account.`,
          },
        ],
      },
      {
        type: "callout",
        text: "Deleting your account immediately removes your name, phone number, email address, linked Google or Apple sign-in, city, advertising attribution and saved searches, and takes all your listings offline. We keep a record of past payments with your personal details removed, for tax and accounting purposes. Messages you have already sent stay in the other person's conversation, no longer linked to your identity.",
      },
    ],
  },
  {
    id: "your-rights",
    title: "Your rights",
    icon: UserCheck,
    blocks: [
      {
        type: "paragraph",
        text: "You can review and update your name, city and contact details at any time from your profile page, and turn off push notifications in your device settings.",
      },
      {
        type: "paragraph",
        text: "To ask for a copy of your data, correct it, or raise a grievance, contact us using the details below. We will respond within the time required by applicable law, including India's Digital Personal Data Protection Act, 2023.",
      },
    ],
  },
  {
    id: "security",
    title: "Security",
    icon: Lock,
    blocks: [
      {
        type: "paragraph",
        text: "All data sent between your device and our servers is encrypted in transit (HTTPS). We take reasonable technical and organisational measures to protect your information. However, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
      },
    ],
  },
  {
    id: "childrens-privacy",
    title: "Children's privacy",
    icon: Baby,
    blocks: [
      {
        type: "paragraph",
        text: "Lokesha is not directed at children under 18, and we do not knowingly collect their data.",
      },
    ],
  },
  {
    id: "policy-changes",
    title: "Changes to this policy",
    icon: FileEdit,
    blocks: [
      {
        type: "paragraph",
        text: 'We may update this Privacy Policy from time to time. When we do, we will update the "Last updated" date at the top of this page.',
      },
    ],
  },
  {
    id: "contact",
    title: "Contact",
    icon: Mail,
    blocks: [
      {
        type: "paragraph",
        text: `Questions about this policy, or a request about your data? Email ${PRIVACY_CONTACT_EMAIL} or use our contact page.`,
      },
    ],
  },
];
