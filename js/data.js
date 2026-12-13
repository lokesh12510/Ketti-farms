/*
  Ketti Microgreens — site content.
  Edit prices, varieties, contacts and delivery areas here.
  Everything on the page (price list, varieties, order form) is built from this file.
*/
window.KETTI = {
  contacts: [
    { name: "Hema Malini", phone: "94433 49146", wa: "919443349146" },
    { name: "Suganti", phone: "93443 75516", wa: "919344375516" }
  ],

  address: "Achanakal, Kethi, The Nilgiris 643215, Tamil Nadu",
  /* "Get directions" opens Google Maps navigation from the visitor's location */
  mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Achanakal%2C+Kethi%2C+The+Nilgiris+643215%2C+Tamil+Nadu",

  areas: ["Ketti", "Lovedale", "Ooty", "Coonoor"],
  /* Shown in the order form; delivery arranged on WhatsApp. */
  areasOnRequest: ["Kotagiri", "Wellington", "Coimbatore"],
  days: ["Tuesday", "Friday"],

  varieties: [
    { id: "radish", name: "Radish", taste: "Peppery and crisp, with bright pink stems.", uses: "Salads, sandwiches, tacos, eggs", tint: "#f6dbe6" },
    { id: "amaranth", name: "Red Amaranth", taste: "Mild and earthy, deep magenta all through.", uses: "Plating, soups, rice bowls", tint: "#efd3df" },
    { id: "mustard", name: "Mustard", taste: "Sharp, with a quick wasabi-like heat.", uses: "Chaats, curries, burgers", tint: "#e5ecd2" },
    { id: "pea", name: "Pea Shoots", taste: "Sweet and fresh, like a just-shelled pea.", uses: "Stir-fries, salads, snacking", tint: "#dfeccf" },
    { id: "sunflower", name: "Sunflower", taste: "Nutty and crunchy, with thick juicy stems.", uses: "Wraps, smoothies, salads", tint: "#f3edcf" },
    { id: "broccoli", name: "Broccoli", taste: "Mild and slightly cabbage-like.", uses: "Smoothies, omelettes, sandwiches", tint: "#e2e8d8" }
  ],

  /* min–max in rupees. unit is what the price is "per". */
  prices: [
    { id: "p50", name: "50 g pack", note: "One variety", min: 60, max: 70, unit: "pack" },
    { id: "p100", name: "100 g pack", note: "One variety", min: 110, max: 130, unit: "pack" },
    { id: "box", name: "Weekly home box", note: "4 × 50 g, mixed varieties", min: 800, max: 900, unit: "month" },
    { id: "chef", name: "Chef pack, cut fresh", note: "250 g or 500 g, for hotels and restaurants", min: 900, max: 1100, unit: "kg" },
    { id: "tray", name: "Live tray, uncut", note: "The chef snips to order", min: 250, max: 350, unit: "tray" }
  ],

  /* What can be picked in the order form. "mixed" packs don't need a variety. */
  orderPacks: [
    { id: "p50", label: "50 g pack", min: 60, max: 70 },
    { id: "p100", label: "100 g pack", min: 110, max: 130 },
    { id: "c250", label: "Chef pack 250 g", min: 225, max: 275 },
    { id: "c500", label: "Chef pack 500 g", min: 450, max: 550 },
    { id: "tray", label: "Live tray", min: 250, max: 350 },
    { id: "box", label: "Weekly home box (1 month)", min: 800, max: 900, mixed: true }
  ]
};
