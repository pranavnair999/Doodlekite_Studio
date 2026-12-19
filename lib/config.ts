/**
 * ============================================================
 *  DOODLEKITE STUDIO – EDIT YOUR BUSINESS DETAILS HERE
 * ============================================================
 * Everything you are likely to change (contact details, prices,
 * navigation, form options) lives in this one file.
 *
 * Contact details can also be set with environment variables
 * (see .env.example) – handy for Vercel. If an env variable is
 * empty, the placeholder value below is used.
 */

export const siteConfig = {
  name: "DoodleKite Studio",
  tagline: "Creative Designs That Make Your Business Stand Out.",
  description:
    "DoodleKite Studio is a freelance graphic design studio creating posters, price lists, social media graphics, catalogues and event flyers for local businesses, small brands and college events.",

  // Your live website address (used for SEO + sitemap)
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://your-site.vercel.app",

  // 👇 Replace these placeholders with your real details
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "doodlekite.studio@gmail.com",
  // Country code + number, digits only. Example (India): 919876543210
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918693831820",

  // Formspree form ID – see README ("Make the enquiry form send emails")
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID || "",

  deliveryTime: "48 hours",
  year: 2026,
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Work Portfolio", href: "/portfolio" },
  { label: "Who We Serve", href: "/#who-we-serve" },
  { label: "Pricing", href: "/#pricing" },
  { label: "How It Works", href: "/#how-it-works" },
];

export const ctaLink = { label: "Get Your Design", href: "/get-started" };

/** Options used by the enquiry form */
export const businessTypes = [
  "Cafe / Restaurant",
  "Home Baker / Bakery",
  "Beauty Salon / Spa",
  "Coaching Class / Tutor",
  "Boutique / Clothing",
  "College Committee / Event",
  "Small Local Business",
  "Other",
];

export const designOptions = [
  "Promotional Poster",
  "Menu / Price List",
  "Social Media Graphics",
  "Catalogue",
  "Admission / Event Flyer",
  "Custom Request",
];

/**
 * PRICING – placeholder amounts only. Replace `price` with your real
 * rates (e.g. "₹499"). Set `price` to "" to show "Ask for a quote".
 */
export const pricingCurrencyNote = "Pricing depends on design complexity and project requirements.";

export const pricing = [
  { icon: "megaphone", title: "Promotional Posters", description: "Offers, launches and announcements that stop the scroll.", price: "₹XXX" },
  { icon: "file", title: "Menu & Price-List Designs", description: "Clear, good-looking menus and service lists, ready to print.", price: "₹XXX" },
  { icon: "phone", title: "Social Media Creatives", description: "Posts and stories sized for Instagram and WhatsApp status.", price: "₹XXX" },
  { icon: "book", title: "Product Catalogues", description: "Multi-item catalogues that show off your range.", price: "₹XXX" },
  { icon: "calendar", title: "Event Posters", description: "Fest, workshop and event posters with real visual punch.", price: "₹XXX" },
  { icon: "pen", title: "Custom Design Requests", description: "Something different? Tell us and we'll scope it together.", price: "" },
] as const;

/** Country codes for the phone field in the enquiry form (first one is the default). */
export const countryCodes = [
  { label: "IN +91", code: "+91" },
  { label: "US/CA +1", code: "+1" },
  { label: "UK +44", code: "+44" },
  { label: "UAE +971", code: "+971" },
  { label: "SA +966", code: "+966" },
  { label: "QA +974", code: "+974" },
  { label: "OM +968", code: "+968" },
  { label: "KW +965", code: "+965" },
  { label: "SG +65", code: "+65" },
  { label: "AU +61", code: "+61" },
  { label: "NZ +64", code: "+64" },
  { label: "DE +49", code: "+49" },
  { label: "FR +33", code: "+33" },
  { label: "NP +977", code: "+977" },
  { label: "LK +94", code: "+94" },
  { label: "BD +880", code: "+880" },
  { label: "PK +92", code: "+92" },
];