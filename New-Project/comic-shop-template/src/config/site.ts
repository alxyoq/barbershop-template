/* ============================================================================
 *  SITE CONFIG  —  the only file you need to edit for a new business.
 *  ---------------------------------------------------------------------------
 *  Every string, price, colour and image on the site is read from here.
 *  Leave any image `src` as an empty string ("") to render the built-in
 *  comic-halftone placeholder instead. No external assets required.
 * ==========================================================================*/

export type MediaSrc = string; // "" -> built-in placeholder

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  /** Determines which icon is drawn. */
  platform:
    | "instagram"
    | "facebook"
    | "yelp"
    | "tiktok"
    | "x"
    | "youtube"
    | "email"
    | "phone";
  href: string;
  label: string;
}

export interface TeamMember {
  name: string;
  role: string;
  photo: MediaSrc;
}

export interface ServiceItem {
  name: string;
  price: string;
  /** Optional expandable blurb shown under the service name. */
  detail?: string;
}

export interface HoursRow {
  day: string;
  short: string;
  value: string;
}

export const site = {
  /* ---------------------------------------------------------------------- */
  /*  BRAND                                                                  */
  /* ---------------------------------------------------------------------- */
  brand: {
    /** Small, letter-spaced line above the big wordmark. Use "" to hide. */
    kicker: "EST. 20XX",
    /** The big wordmark. Split across two lines for the stacked logo look. */
    nameTop: "YOUR",
    nameBottom: "BUSINESS",
    /** Used in <title>, footer copyright and alt text. */
    fullName: "Your Business",
    tagline: "Walk-ins welcome",
    /** Optional logo file for the footer. "" -> drawn badge placeholder. */
    logo: "" as MediaSrc,
    /** Year the copyright line starts from. */
    foundedYear: 2024,
  },

  /* ---------------------------------------------------------------------- */
  /*  THEME  —  hex values, injected as CSS variables at runtime.            */
  /* ---------------------------------------------------------------------- */
  theme: {
    ink: "#12100E", // near-black line work
    paper: "#F3EDE1", // newsprint page between panels
    brand: "#C8232C", // primary accent
    brandDeep: "#7A1016", // shadowed accent
    brandSoft: "#E8636A", // lifted accent
    pop: "#F2B705", // secondary highlight
  },

  /* ---------------------------------------------------------------------- */
  /*  SEO                                                                    */
  /* ---------------------------------------------------------------------- */
  seo: {
    title: "Your Business — Tagline Goes Here",
    description:
      "A one-page site template for local businesses. Replace this description with a sentence about what you do and where you do it.",
    /** Set once deployed, e.g. "https://yourbusiness.com" */
    url: "https://example.com",
  },

  /* ---------------------------------------------------------------------- */
  /*  CONTACT                                                                */
  /* ---------------------------------------------------------------------- */
  contact: {
    addressLine: "123 Example Street, City, ST 00000",
    phone: "(000) 000-0000",
    phoneHref: "tel:+10000000000",
    email: "hello@example.com",
    /**
     * Google Maps embed URL. Leave "" to show the drawn map placeholder.
     * Format: https://www.google.com/maps?q=YOUR+ADDRESS&output=embed
     */
    mapEmbedUrl: "",
    /** Where the "Open in Maps" button points. */
    mapLinkUrl: "https://maps.google.com",
  },

  /* ---------------------------------------------------------------------- */
  /*  BOOKING CTA                                                            */
  /* ---------------------------------------------------------------------- */
  booking: {
    /** Square, Booksy, Calendly, Acuity… anything. */
    url: "#contact",
    label: "BOOK NOW",
    footerLabel: "Make an appointment",
  },

  /* ---------------------------------------------------------------------- */
  /*  NAVIGATION                                                             */
  /* ---------------------------------------------------------------------- */
  nav: [
    { label: "Team", href: "#team" },
    { label: "Hours", href: "#hours" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Map", href: "#map" },
  ] as NavItem[],

  social: [
    { platform: "instagram", href: "#", label: "Instagram" },
    { platform: "facebook", href: "#", label: "Facebook" },
    { platform: "email", href: "mailto:hello@example.com", label: "Email" },
  ] as SocialLink[],

  /* ---------------------------------------------------------------------- */
  /*  HERO                                                                   */
  /* ---------------------------------------------------------------------- */
  hero: {
    /** "" -> animated comic backdrop. Otherwise a poster image URL. */
    image: "" as MediaSrc,
    /** Optional looping background video (mp4). Takes priority over image. */
    video: "" as MediaSrc,
    /** Darkening over the media, 0–1. */
    overlay: 0.42,
  },

  /* ---------------------------------------------------------------------- */
  /*  SECTIONS                                                               */
  /* ---------------------------------------------------------------------- */
  team: {
    enabled: true,
    title: "Our Team",
    members: [
      { name: "Alex Doe", role: "Owner", photo: "" },
      { name: "Sam Doe", role: "Senior Stylist", photo: "" },
      { name: "Jordan Doe", role: "Front Desk", photo: "" },
      { name: "Riley Doe", role: "Stylist", photo: "" },
      { name: "Casey Doe", role: "Apprentice", photo: "" },
    ] as TeamMember[],
    joinLabel: "Click here to join our team",
    joinHref: "/apply",
  },

  services: {
    enabled: true,
    title: "Services",
    note: "Prices are a starting point — final cost depends on the work.",
    items: [
      { name: "Consultation", price: "Free", detail: "15 minutes, no obligation. Walk in or book ahead." },
      { name: "Standard Service", price: "$40" },
      { name: "Extended Service", price: "$60", detail: "Everything in the standard service plus a finishing treatment." },
      { name: "Premium Service", price: "$85" },
      { name: "Add-On A", price: "$20" },
      { name: "Add-On B", price: "$25", detail: "Pairs well with any standard or extended booking." },
      { name: "Junior (12 and under)", price: "$30" },
      { name: "Senior Rate", price: "$30" },
      { name: "Package — Two Services", price: "$95" },
      { name: "Package — Full Session", price: "$130", detail: "Roughly 90 minutes. Book at least a week out." },
      { name: "Group Booking", price: "Call" },
      { name: "Gift Card", price: "Any" },
    ] as ServiceItem[],
  },

  gallery: {
    enabled: true,
    title: "Gallery",
    /** Add URLs here; empty strings render placeholders. 6–10 works best. */
    images: ["", "", "", "", "", "", "", ""] as MediaSrc[],
  },

  hours: {
    enabled: true,
    title: "Hours",
    /** "" -> greyscale halftone backdrop behind the hours list. */
    backgroundImage: "" as MediaSrc,
    rows: [
      { day: "Monday", short: "Mon", value: "Closed" },
      { day: "Tuesday", short: "Tue", value: "9:00am - 6:30pm" },
      { day: "Wednesday", short: "Wed", value: "9:00am - 6:30pm" },
      { day: "Thursday", short: "Thu", value: "9:00am - 6:30pm" },
      { day: "Friday", short: "Fri", value: "9:00am - 6:30pm" },
      { day: "Saturday", short: "Sat", value: "9:00am - 5:00pm" },
      { day: "Sunday", short: "Sun", value: "Closed" },
    ] as HoursRow[],
  },

  contactPanel: {
    heading: "Get In Touch",
  },

  about: {
    enabled: true,
    title: "About",
    paragraphs: [
      "Open with one sentence that says exactly what you do and exactly where you do it. Follow it with the two or three things you are genuinely known for — the reasons somebody picks you over the place down the block.",
      "Use the second paragraph for the experience itself. What happens when a customer walks in, how long it takes, what they leave with. Close by pointing at your reviews, your history, or whatever proof you have that the first paragraph is true.",
    ],
  },

  map: {
    enabled: true,
    title: "Map",
  },

  /* ---------------------------------------------------------------------- */
  /*  CAREERS PAGE  (/apply)                                                 */
  /* ---------------------------------------------------------------------- */
  careers: {
    title: "Join The Team",
    intro:
      "We hire for attitude first. If you take the craft seriously and you are good with people, send us a note — even if nothing is posted.",
    openings: [
      { role: "Open Role One", type: "Full time", blurb: "Describe the position in a sentence or two. Keep it plain." },
      { role: "Open Role Two", type: "Part time", blurb: "List the must-haves. Licence, years of experience, availability." },
    ],
    /** Where the apply button points — a form URL, or mailto:. */
    applyHref: "mailto:hello@example.com?subject=Application",
    applyLabel: "Send an application",
  },
} as const;

export type Site = typeof site;
