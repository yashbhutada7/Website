// Facts about the firm, confirmed by the owner. Change them here only.
export const FIRM = {
  name: "Grandeur Advisors",
  legalName: "Grandeur Advisors LLP",
  founded: "2022",
  phone: "+91-7218362866",
  email: "Info@grandeuradvisory.com",
  bookingUrl: "https://calendly.com/grandeuradvisory-info/30min",
  bookingLabel: "Book a free 30-minute consultation",
  linkedin: "https://www.linkedin.com/company/grandeur-advisors-llp",
  instagram: "https://www.instagram.com/grandeuradvisorsllp/",
  founderLinkedin: "https://www.linkedin.com/in/ca-yash-radheshyam-bhutada-223ab1100/",
};

// Owner's questionnaire (Q15), 26 Nov 2026.
export const STATS = [
  { value: "30+", n: 30, suffix: "+", label: "Clients served" },
  { value: "200k+", n: 200, suffix: "k+", label: "Billable hours" },
  { value: "20", n: 20, suffix: "", label: "Team members" },
  { value: "7", n: 7, suffix: "", label: "Countries" },
];

export const COUNTRIES = [
  "United States",
  "Canada",
  "United Kingdom",
  "Germany",
  "Portugal",
  "Australia",
  "Thailand",
];

export const INDUSTRIES = [
  "Manufacturing",
  "Distribution",
  "E-commerce",
  "Advertising",
  "Construction",
  "SaaS",
  "IT services",
  "Professional services",
  "Real estate",
];

export const STANDARDS = ["US GAAP", "IFRS"];

// Working hours are set in India time (IST, 24-hour clock; 25 = 1 am the next day).
// The site converts them to each region's local time, including daylight saving.
// `local` hours are already in the region's own time and stay the same all year.
export const TIME_ZONES = [
  {
    zone: "US Eastern",
    note: "Our main working hours",
    tz: "America/New_York",
    ist: [16, 25],
    places: [{ tz: "America/New_York" }],
  },
  {
    zone: "UK & Europe",
    note: "Current time in London",
    tz: "Europe/London",
    ist: [14, 22],
    places: [
      { label: "UK", tz: "Europe/London" },
      { label: "Germany", tz: "Europe/Berlin" },
    ],
  },
  {
    zone: "India (IST)",
    note: "Our home base",
    tz: "Asia/Kolkata",
    ist: [12, 25],
    places: [{ tz: "Asia/Kolkata" }],
  },
  {
    zone: "Australia (Sydney)",
    note: "Afternoon and evening",
    tz: "Australia/Sydney",
    local: [12, 21],
    places: [{ tz: "Australia/Sydney" }],
  },
];

export const SECURITY = [
  {
    title: "NDAs as standard",
    text: "We sign a non-disclosure agreement before we see your data.",
  },
  {
    title: "Two-factor authentication",
    text: "Every system we log in to is protected with 2FA.",
  },
  {
    title: "Need-to-know access",
    text: "Only the people assigned to your account, and introduced to you, can access your data. Not the whole firm.",
  },
];

// Logos already on the site (public/images/tools) plus tools named by the owner.
export const SOFTWARE = [
  { name: "Oracle NetSuite", logo: "/images/tools/Oracle_NetSuite.png" },
  { name: "QuickBooks Online", logo: "/images/tools/QuickBook.svg" },
  { name: "Xero", logo: "/images/tools/Xero.svg" },
  { name: "Zoho", logo: "/images/tools/zoho.svg" },
  { name: "Tipalti", logo: "/images/tools/tipalti.svg" },
  { name: "Bill.com", logo: "/images/tools/bill.svg" },
  { name: "MineralTree", logo: "/images/tools/MineralTree.svg" },
  { name: "Lightyear", logo: "/images/tools/Lightyear.png" },
  { name: "Odoo", logo: "/images/tools/odoo.svg" },
  { name: "Vend", logo: "/images/tools/Vend.svg" },
];
export const SOFTWARE_TEXT_ONLY = ["Dext", "A2X"];
