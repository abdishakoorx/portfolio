// Add more screenshots to a project's `images` list and they show up on its page.
export const products = [
  {
    slug: "online-shop",
    title: "Online shop with stock control",
    summary: "An online shop with a second side for running it. Customers browse and buy. You manage stock and shop activities.",
    audience: "Shops that want to sell online and keep stock in order.",
    features: [
      "A shopping side for your customers",
      "An admin side for stock and day-to-day shop activities",
      "Takes M-Pesa, card and cash",
      "Records sales made on credit",
    ],
    images: [
      { src: "/e-commerce-client.png", alt: "Shopping side of the online shop" },
      { src: "/e-commerce-admin.png", alt: "Admin side of the online shop" },
    ],
  },
  {
    slug: "offline-pos",
    title: "Offline point of sale",
    summary: "A point of sale that keeps working without internet. Internet is needed only for updates.",
    audience: "Shops that can't stop selling when the connection drops.",
    features: [
      "Keeps selling when the internet is down",
      "Your data and backups stay on your own computer",
      "No online copy of your data, so it is yours only",
      "Export everything and back it up to a USB drive",
    ],
    images: [{ src: "/offline-pos.png", alt: "Offline point of sale screen" }],
  },
  {
    slug: "wifi-billing",
    title: "WiFi billing",
    summary: "Billing for hotspot operators. Customers get a message when their connection stops, and are reconnected as soon as they pay.",
    audience: "Hotspot businesses.",
    features: [
      "Tells customers when their connection stops",
      "Reconnects them instantly once they pay",
    ],
    images: [{ src: "/wifi-billing.png", alt: "WiFi billing system screen" }],
  },
];

export const earlierWork = [
  {
    slug: "doctor-appointments",
    title: "Doctor appointment system",
    summary: "A web app for managing doctor appointments and patient records.",
    audience: "Clinics, private practices and other businesses that book patients.",
    images: [{ src: "/doctorwhere.webp", alt: "Doctor appointment system screen" }],
    live: "https://doctorwhere.vercel.app/",
    code: "https://github.com/abdishakoorx/doctor_appoinment",
  },
  {
    slug: "travel-planner",
    title: "AI travel planner",
    summary: "A web app that uses AI to recommend what to do on a trip.",
    audience: "Travel agencies and tour operators who plan trips for clients.",
    images: [{ src: "/greatertrips.webp", alt: "AI travel planner screen" }],
    live: "https://greatertrips.vercel.app/",
    code: "https://github.com/abdishakoorx/trip_planner",
  },
  {
    slug: "video-shorts",
    title: "AI video shorts creator",
    summary: "A tool that uses AI to create YouTube shorts.",
    audience: "Businesses and creators who market with short videos.",
    images: [{ src: "/meeedia.webp", alt: "AI video shorts creator screen" }],
    live: "https://meeeedia.vercel.app/",
    code: "https://github.com/abdishakoorx/meeedia",
  },
  {
    slug: "property-management",
    title: "Property management system",
    summary: "A system for landlords and agents to manage property.",
    audience: "Landlords, letting agents and property managers.",
    images: [{ src: "/primestate.webp", alt: "Property management system screen" }],
    live: "https://primestate-eta.vercel.app/",
    code: "https://github.com/abdishakoorx/primestate",
  },
];

export const allProjects = [...products, ...earlierWork];
