/*
  S&R Decorators: EDIT YOUR NUMBERS HERE.
  -----------------------------------------
  Every value on the site that may change lives in this one file.
  Anything still written in [square brackets] shows on the site with a
  YELLOW highlight, so you can see what's left to fill in.
  Replace the bracketed text and the highlight disappears.
  Keep the quotes "..." and commas.
*/
window.SITE = {
  phone: "(973) 732-4671",
  email: "[quotes@yourdomain.com]",
  hours: "[Mon–Fri 8am–5pm]",

  // Stat bar under the hero
  stats: {
    presses: "3",                 // automatic presses
    heads: "20",                  // embroidery heads
    turnaroundDays: "[X]",        // standard turnaround, in business days
    location: "Newark, NJ"
  },

  // Turnaround & minimums section
  turnaround: {
    standard: "[X]",              // business days after blanks + art approved
    rush: "[X]",                  // rush business days
    rushNote: "[Rush fee: X%]"
  },
  minimums: {
    screen: "[X]",                // pieces per design, screen printing
    embroidery: "[X]"             // pieces per design, embroidery
  },
  maxColors: "[X]",               // max screen colors per location

  // Receiving
  receiving: {
    dockHours: "[Mon–Fri 8am–4pm]",
    countWithin: "[1]",           // business days to count & report
    overs: "[Overs/spoilage policy: e.g. up to X% of blanks may be used for setup. Please send X% overs.]",
    misprints: "[Misprint policy: who replaces garments damaged in production.]"
  },

  payment: "[Net 30 for approved accounts. Credit card or ACH for new accounts.]",

  // Equipment cards
  equipment: [
    { count: "3",   name: "Automatic presses",  detail: "M&R Sportsman EX. [X]-color / [X]-station" },
    { count: "[X]", name: "Conveyor dryers",    detail: "M&R Sprint 3000 [confirm]" },
    { count: "20",  name: "Embroidery heads",   detail: "[Brand: SWF / Tajima. Heads per machine]" },
    { count: "[X]", name: "Screens in rotation", detail: "[Mesh counts: 110–305]" },
    { count: "[X]", name: "Ink colors on the shelf", detail: "Pantone mixing in-house" },
    { count: "[X]", name: "Square feet",        detail: "Production + receiving in Newark, NJ" }
  ],

  // Contract price grid: per piece, customer-supplied blanks, 1 location.
  // Use "" or "[$]" for prices not set yet.
  pricing: {
    screen: {
      title: "Screen printing: price per piece, 1 location",
      cols: ["1 color", "2 colors", "3 colors", "4 colors", "5 colors", "6 colors"],
      rows: [
        { qty: "144–287",     prices: ["[$]", "[$]", "[$]", "[$]", "[$]", "[$]"] },
        { qty: "288–499",     prices: ["[$]", "[$]", "[$]", "[$]", "[$]", "[$]"] },
        { qty: "500–999",     prices: ["[$]", "[$]", "[$]", "[$]", "[$]", "[$]"] },
        { qty: "1,000–2,499", prices: ["[$]", "[$]", "[$]", "[$]", "[$]", "[$]"] },
        { qty: "2,500–5,000", prices: ["[$]", "[$]", "[$]", "[$]", "[$]", "[$]"] }
      ],
      note: "[Screen setup: $X per color. Underbase on darks counts as a color. Extra locations priced separately.]"
    },
    embroidery: {
      title: "Embroidery: price per piece, 1 location",
      cols: ["Up to 5k stitches", "5k–8k", "8k–10k", "10k–15k"],
      rows: [
        { qty: "48–143",      prices: ["[$]", "[$]", "[$]", "[$]"] },
        { qty: "144–499",     prices: ["[$]", "[$]", "[$]", "[$]"] },
        { qty: "500–999",     prices: ["[$]", "[$]", "[$]", "[$]"] },
        { qty: "1,000+",      prices: ["[$]", "[$]", "[$]", "[$]"] }
      ],
      note: "[Digitizing: $X one-time, free over X pieces. 3D puff +$X.]"
    }
  },

  // Download button: replace this PDF in /assets with your real price sheet.
  priceSheetPdf: "assets/srdeco-contract-price-sheet.pdf"
};
