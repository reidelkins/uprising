// ─────────────────────────────────────────────────────────────────────────────
// SITE DATA — edit everything here in one place. No code knowledge needed.
// ─────────────────────────────────────────────────────────────────────────────

// 1) STRIPE PAYMENT LINKS ------------------------------------------------------
// Create a Payment Link in your Stripe Dashboard (Products → Payment Links),
// then paste each URL below. Until then these point to the Pricing page.
export const STRIPE_LINKS = {
  twice: "#", // e.g. "https://buy.stripe.com/xxxxxxxx"
  unlimited: "#",
  dropin: "#",
};

// 2) GOOGLE CALENDAR EMBED -----------------------------------------------------
// In Google Calendar → Settings → "Integrate calendar" → copy the "Embed code"
// src URL and paste it here. The sample below shows a public demo calendar.
export const CALENDAR_EMBED_SRC =
  "https://calendar.google.com/calendar/embed?src=en.usa%23holiday%40group.v.calendar.google.com&ctz=America%2FNew_York&mode=WEEK&showTitle=0&showPrint=0&showCalendars=0";

// 3) CONTACT / LOCATION --------------------------------------------------------
export const CONTACT = {
  addressLine1: "123 Gulf Blvd", // TODO: update
  addressLine2: "[Your Town], FL 00000", // TODO: update
  hours: [
    { day: "Mon–Fri", time: "5:30a · 8:30a · 9:30a · 4:30p · 5:30p" },
    { day: "Saturday", time: "9:00a" },
    { day: "Sunday", time: "Rest day" },
  ],
  instagram: "#",
  facebook: "#",
};

// 4) MEMBERSHIP PLANS ----------------------------------------------------------
export const PLANS = [
  {
    key: "twice",
    name: "Twice a Week",
    blurb: "A steady, sustainable routine.",
    price: "$105",
    cadence: "/mo",
    note: "Billed monthly · cancel anytime",
    popular: false,
    features: [
      "2 group classes every week",
      "Access to every class time",
      "Member resources & app",
      "Pause or cancel anytime",
    ],
    cta: "Start membership",
  },
  {
    key: "unlimited",
    name: "Unlimited",
    blurb: "Train as often as you like.",
    price: "$125",
    cadence: "/mo",
    note: "Billed monthly · cancel anytime",
    popular: true,
    features: [
      "Unlimited group classes",
      "Open gym access",
      "Free monthly nutrition check-ins",
      "Priority on specialty programs",
    ],
    cta: "Start membership",
  },
  {
    key: "dropin",
    name: "Drop-In",
    blurb: "Visiting town or testing the waters.",
    price: "$20",
    cadence: "/class",
    note: "One-time · no membership needed",
    popular: false,
    features: [
      "Any single group class",
      "Drop-ins & visitors welcome",
      "All gear provided",
      "Apply it to a membership later",
    ],
    cta: "Pay drop-in",
  },
];

// 5) CLASS SCHEDULE ------------------------------------------------------------
const weekday = [
  { time: "5:30 AM", name: "CrossFit" },
  { time: "8:30 AM", name: "CrossFit" },
  { time: "9:30 AM", name: "CrossFit" },
  { time: "4:30 PM", name: "CrossFit" },
  { time: "5:30 PM", name: "CrossFit" },
];

export const WEEK = [
  { day: "Mon", classes: weekday },
  { day: "Tue", classes: weekday },
  { day: "Wed", classes: weekday },
  { day: "Thu", classes: weekday },
  { day: "Fri", classes: weekday },
  { day: "Sat", classes: [{ time: "9:00 AM", name: "Partner WOD" }] },
  { day: "Sun", classes: [] },
];

// 6) RECENT WORKOUTS -----------------------------------------------------------
export const WODS = [
  { date: "JUN 9", type: "Metcon", title: '"Helen" variation', detail: "3 rounds for time — 400m run, 21 KB swings, 12 pull-ups." },
  { date: "JUN 7", type: "Strength", title: "Back Squat 5×3", detail: "Build to a heavy triple, then 3 sets of max push-ups EMOM." },
  { date: "JUN 6", type: "Partner WOD", title: 'Saturday "You Go, I Go"', detail: "30-min AMRAP with a partner — row, wall balls, box jumps." },
  { date: "JUN 5", type: "Conditioning", title: "Death by Burpees", detail: "Add one burpee each minute until you can't keep pace. Spicy." },
];

// 7) APPROVED PRODUCTS ---------------------------------------------------------
export const PRODUCTS = [
  { cat: "PROTEIN", name: "Whey Isolate", note: "Clean recovery protein — our daily go-to." },
  { cat: "PROTEIN", name: "Plant Protein", note: "Dairy-free option that actually tastes good." },
  { cat: "RECOVERY", name: "Electrolytes", note: "Stay hydrated through Florida summer WODs." },
  { cat: "RECOVERY", name: "Creatine", note: "Simple, proven, coach-approved." },
  { cat: "GEAR", name: "Lifting Shoes", note: "Stable base for squats and cleans." },
  { cat: "GEAR", name: "Jump Rope", note: "The speed rope we use for double-unders." },
  { cat: "GEAR", name: "Knee Sleeves", note: "Warmth and support for heavy days." },
  { cat: "NUTRITION", name: "Meal Prep Guide", note: "Our coaches' starter macro playbook." },
];

// 8) TESTIMONIALS --------------------------------------------------------------
export const REVIEWS = [
  { name: "JASON T.", text: "Jezza and the team are amazing people. You couldn't ask for more caring people to guide you through your fitness needs!" },
  { name: "JESSICA P.", text: "I dropped in before leaving for a cruise and had a great experience. The coach was friendly, all of the athletes were welcoming, and I had a great workout. Highly recommend!!" },
  { name: "KERI G.", text: "Amazing staff. Coach Jezza truly cares about each individual, their progress, their goals, and their achievements. Everyone who goes here is incredibly supportive and motivational." },
];

export const NAV_LINKS = [
  { href: "/", label: "Home", key: "home" },
  { href: "/pricing", label: "Pricing", key: "pricing" },
  { href: "/schedule", label: "Schedule", key: "schedule" },
  { href: "/resources", label: "Resources", key: "resources" },
  { href: "/#about", label: "About", key: "about" },
];
