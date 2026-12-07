// ============================================
// AGENT CONFIG - Edit ONLY this file for a new agent
// ============================================

const AGENT_CONFIG = {

  // ── Personal Info ──
  name: {
    first: "Javeria",
    middle: "Shamsi",     // Displayed in bold
    last: "Akhtar",
    full: "Javeria Shamsi Akhtar"
  },
  title: "Property Broker & Lease Advisor",
  badge: "Multiple Award-Winning Agent",
  profileImage: "https://drive.propcon.co.za/user/20241009/acff0b0c2f84b5e7b64a227330eb53be/20241009092534.jpg",
  profileUrl: "https://www.property24.com/estate-agents/evolate-real-estate/javeria-s-akhtar/465917",

  // ── Short Link ──
  shortLink: {
    url: "https://shamsi.co.za",
    text: "shamsi.co.za"
  },

  // ── Contact ──
  contact: {
    phone: "+27791654894",
    email: "javeria@evolate.co.za",
    whatsapp: "27791654894"   // No + sign, for wa.me link
  },

  // ── Social Media ──
  social: {
    tiktok: "https://www.tiktok.com/@soldbyjaveria",
    tiktokUsername: "soldbyjaveria",
    instagram: "https://www.instagram.com/soldbyjaveria",
    instagramUsername: "soldbyjaveria"
  },

  // ── Listings ──
  listings: {
    forSale: {
      url: "https://www.property24.com/for-sale/agency/evolate-real-estate/javeria-s-akhtar/465917",
      count: 52
    },
    toRent: {
      url: "https://www.property24.com/to-rent/agency/evolate-real-estate/javeria-s-akhtar/465917",
      count: 18
    },
    evolate: {
      url: "https://www.evolate.co.za/estate-agent/javeria-akhtar",
      count: 139
    }
  },

  // ── News Ticker ──
  // The ticker scrolls the items below across the page.
  //
  // WHY MANUAL ITEMS? Property24 / Evolate block cross-origin scraping
  // (CORS + bot protection), so the browser cannot fetch live listings.
  // Easiest reliable option: keep "autoFetch" false and update this list
  // yourself whenever you want (same as editing any other value here).
  ticker: {
    enabled: true,
    speedSeconds: 30,   // one full loop duration — higher = slower scroll
    autoFetch: false,   // true = try fetching feedUrl at runtime (needs a CORS-friendly JSON endpoint)
    feedUrl: "",        // e.g. a Cloudflare Worker / JSONBin URL returning ["item1","item2",...]
    items: [
      "🏠 Just Listed: Modern 3-Bed Family Home in Centurion",
      "🔑 New Rental Available: Luxury Apartment in Sandton",
      "⭐ 5-Star Service — Multiple Award-Winning Agent",
      "📞 Call or WhatsApp for a Free Market Valuation",
      "🌐 Browse all listings on Property24 & Evolate.co.za"
    ]
  },

  // ── Areas Serviced ──
  areas: [
    "Boksburg",
    "Centurion",
    "Eikenhof",
    "Johannesburg",
    "Midrand",
    "Randburg",
    "Roodepoort",
    "Sandton"
  ],

  // ── Company ──
  company: {
    name: "Evolate Properties",
    formerName: "Titan Property Group",
    url: "https://www.evolate.co.za",
    aboutUrl: "https://www.evolate.co.za/about-us",
    logo: "https://drive.propcon.co.za/agency/a3fea99cf5faab20f2348410e677d942/branch/b85d580bd35b51e00d46007739ff5291/images/logo-big-new.webp",
    tagline: "Helping clients buy, sell & rent with confidence."
  },

  // ── Review ──
  review: {
    url: "https://search.google.com/local/writereview?placeid=ChIJs3RFH15zlR4RolPpvy-Aw4g"
  },

  // ── Contact Form (Web3Forms) ──
  web3forms: {
    accessKey: "e53831f5-bc05-491f-8e5f-6de8293f334e",
    subject: "New Inquiry from Javeria's Profile",
    redirectMobile: "https://shamsi.co.za/javeria?thanks=1",
    redirectDesktop: "https://akhtar.co.za/javeria?thanks=1"
  },

  // ── SEO / Meta ──
  seo: {
    pageTitle: "Javeria Shamsi Akhtar | Property Broker & Lease Advisor",
    description: "Award-winning Property Broker & Lease Advisor at Evolate Properties. Expert guidance for buying, selling, and renting properties.",
    keywords: "Javeria Shamsi Akhtar, Evolate Properties, Property Broker, Lease Advisor, Real Estate South Africa, Property24, Titan Property Group",
    ogImage: "https://drive.propcon.co.za/user/20241009/acff0b0c2f84b5e7b64a227330eb53be/20241009092534.jpg",
    ogUrl: "https://agent.propcon.co.za/estate-agent/javeria-akhtar",
    twitterCreator: "@soldbyjaveria"
  },

  // ── Expertise (for Schema.org) ──
  expertise: [
    "Real Estate",
    "Property Investment",
    "Lease Management",
    "Property Renovation"
  ]
};
