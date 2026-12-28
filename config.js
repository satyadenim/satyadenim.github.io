/* =====================================================================
   SATYA DENIM — SITE CONFIG  (single source of truth)
   Everything on the page — header, hero, offers, footer — reads from here.
   ===================================================================== */

const SITE_CONFIG = {
  /* ---------- Brand ---------- */
  brandName: "Satya Denim",
  tagline: "Custom Denim & Jeans • Men & Women • Perfect Fit",

  // Footer tagline (longer sales line under the brand). Falls back to `tagline` if omitted.
  footerTagline: "Customise your denim now for men and women — choose your style & size, add to cart, order on WhatsApp.",

  // Proprietor — renders in the footer as "Prop: Srinu Reddy"
  proprietor: "Srinu Reddy",

  /* ---------- Hero ---------- */
  // Hero text — words wrapped in *asterisks* OR ~tildes~ show gold.
  heroTagline: "Style that's *designed for you*",
  heroSubtext: "Customize your Denim now for men and women — choose your *style* & *size*, add to cart, order on *WhatsApp*.",

  // Rotating hero banners
  heroFolder: "images/hero/",
  heroExt: "webp",
  heroImages: ["hero1","hero2","hero3","hero4","hero5","hero6","hero7","hero8","hero9","hero10","hero"],
  heroRotateInterval: 5000,

  /* ---------- Offers tab (right-side) ---------- */
  offers: [
    "🎉 Exclusive Offer: 10% OFF your first custom-fit order!",
    "🚚 Free delivery within Mumbai on orders over ₹3000",
    "✂️ Free tailoring on all made-to-measure jeans this month",
    "👖 Buy 2 jeans, get a denim shirt at 20% OFF",
    "🔥 Clearance coming soon — watch this space!",
  ],
  offersInterval: 3500,
  offersAutoPeek: true,      // periodically slide the offer panel open to attract attention
  offersPeekEvery: 8000,     // ms between auto-peeks
  offersPeekHold: 3000,      // ms the panel stays open during a peek

  /* ---------- Assets ---------- */
  logo: "images/logo.png",
  cursor: "images/scissors-cursor-32.png",
  cursorHotspot: "4 4",

  /* ---------- Contact ---------- */
  whatsappNumber: "918850299733",
  phoneDisplay: "+91 88502 99733",
  location: "Shop No 1 Acharya Marg Station Road, Near Borbadevi Mandir (Landmark: Lijjat Papad Company), Govandi East, Mumbai, Maharashtra 400088, India",
  hours: "Mon–Sat: 11:00 AM – 10:00 PM",

  /* ---------- Maps ---------- */
  // Short share link → used by the "Get Directions" button.
  directionsUrl: "https://maps.app.goo.gl/SkJb56XBvVL42DKS7",

  // FULL EMBED url → used by the footer mini-map <iframe>.
  // Get it from: Google Maps → Share → "Embed a map" → copy ONLY the src="..." value.
  // NOTE: the short maps.app.goo.gl link will NOT load in an iframe — you need this embed url.
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d784.4560417502616!2d72.91815!3d19.0513514!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c740a1cc984f%3A0x1170735f9c3184f8!2sSatya%20Denim!5e1!3m2!1sen!2sin!4v1787558125211!5m2!1sen!2sin",

  /* ---------- Socials (leave "" to auto-hide an icon) ---------- */
  socials: {
    whatsapp:  "",
    instagram: "https://instagram.com/satyadenim88",
    facebook:  "https://www.facebook.com/people/satyadenim88/61557141748925/",
    threads:   "https://www.threads.com/@satyadenim88",
    youtube:   "https://www.youtube.com/@SatyaDenim",
    twitter:   "",
  },

  /* ---------- Footer credit ---------- */
  creditName: "Krishna Andhe",
  creditUrl:  "https://krishnaandhe.github.io/referrer",

  /* ---------- Commerce / messages ---------- */
  currency: "₹",
  orderMessage: "Hello Satya Denim 👋, I'm interested in *{name}* ({price}). Is it available?",
  cartMessageHeader: "Hello Satya Denim 👋, I'd like to order the following:",
};
