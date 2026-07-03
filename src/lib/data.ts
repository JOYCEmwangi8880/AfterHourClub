export type Service = {
  id: string;
  name: string;
  category: string;
  duration: number; // minutes
  price: number; // USD
  deposit: number; // USD
  description: string;
  image: string;
  popular?: boolean;
  homeService?: boolean;
  forKids?: boolean;
};

export type Branch = {
  id: string;
  city: string;
  country: string;
  address: string; // neighborhood / area only — no street
  hours: string;
  image: string;
};

export const COUNTRIES = [
  "Canada",
  "Australia",
  "Switzerland",
  "Norway",
  "Netherlands",
  "Finland",
  "New Zealand",
  "Ireland",
  "Sweden",
  "Germany",
];

export const CATEGORIES = [
  "Barber",
  "Kids",
  "Hair Salon",
  "Nail Salon",
  "Massage",
  "Wellness",
  "Day Spa",
  "Home Services",
] as const;

export const SERVICES: Service[] = [
  // BARBER
  {
    id: "signature-cut",
    name: "Signature Cut & Style",
    category: "Barber",
    duration: 60,
    price: 65,
    deposit: 15,
    description:
      "A tailored haircut with a full consultation, hot-towel finish and signature styling — designed for a lasting silhouette.",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80",
    popular: true,
    homeService: true,
  },
  {
    id: "hot-towel-shave",
    name: "Hot Towel Shave",
    category: "Barber",
    duration: 45,
    price: 45,
    deposit: 10,
    description: "A traditional straight-razor shave with warm oils, hot towels and a soothing after-balm.",
    image: "https://images.unsplash.com/photo-1521490878406-de78ff4b7c56?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "beard-sculpt",
    name: "Beard Sculpt & Line-up",
    category: "Barber",
    duration: 30,
    price: 30,
    deposit: 8,
    description: "Precision beard shaping, edge line-up and conditioning treatment to keep the shape sharp.",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1200&q=80",
    homeService: true,
  },

  // KIDS
  {
    id: "kids-cut",
    name: "Kids Cut (under 12)",
    category: "Kids",
    duration: 30,
    price: 28,
    deposit: 5,
    description: "A calm, patient chair for kids — cartoons on, snacks welcome, hair off.",
    image: "https://images.unsplash.com/photo-1621607512022-6aecc4fed814?auto=format&fit=crop&w=1200&q=80",
    forKids: true,
    homeService: true,
  },
  {
    id: "father-son",
    name: "Father & Son Cut",
    category: "Kids",
    duration: 75,
    price: 85,
    deposit: 20,
    description: "Side-by-side cut and style for two — a shared ritual with a complimentary espresso or juice.",
    image: "https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?auto=format&fit=crop&w=1200&q=80",
  },

  // HAIR SALON
  {
    id: "womens-cut",
    name: "Women's Cut & Blow-dry",
    category: "Hair Salon",
    duration: 75,
    price: 85,
    deposit: 20,
    description: "Consultation, precision cut and a lasting blow-dry finish suited to your hair type.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
    popular: true,
  },
  {
    id: "full-color",
    name: "Full Colour",
    category: "Hair Salon",
    duration: 150,
    price: 180,
    deposit: 40,
    description: "Root-to-tip single-process colour with a bespoke gloss and finishing blow-dry.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "balayage",
    name: "Balayage / Highlights",
    category: "Hair Salon",
    duration: 180,
    price: 240,
    deposit: 60,
    description: "Hand-painted highlights for sun-kissed depth, finished with a toning gloss.",
    image: "https://images.unsplash.com/photo-1595475884562-073c30d45670?auto=format&fit=crop&w=1200&q=80",
    popular: true,
  },
  {
    id: "keratin",
    name: "Keratin Smoothing",
    category: "Hair Salon",
    duration: 150,
    price: 220,
    deposit: 50,
    description: "A frizz-taming keratin treatment that leaves hair silky and manageable for months.",
    image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1200&q=80",
  },

  // NAIL SALON
  {
    id: "classic-mani",
    name: "Classic Manicure",
    category: "Nail Salon",
    duration: 45,
    price: 35,
    deposit: 8,
    description: "File, shape, cuticle care and a lasting polish of your choice.",
    image: "https://images.unsplash.com/photo-1610992015762-45dca7a1f0dc?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "gel-mani",
    name: "Gel Manicure",
    category: "Nail Salon",
    duration: 60,
    price: 55,
    deposit: 12,
    description: "Long-lasting gel polish with chip-free wear for up to three weeks.",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "luxury-pedi",
    name: "Luxury Pedicure",
    category: "Nail Salon",
    duration: 75,
    price: 70,
    deposit: 15,
    description: "Soak, exfoliation, callus care, massage and a flawless polish finish.",
    image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1200&q=80",
  },

  // MASSAGE
  {
    id: "swedish-60",
    name: "Swedish Massage (60 min)",
    category: "Massage",
    duration: 60,
    price: 95,
    deposit: 20,
    description: "Flowing, medium-pressure massage to release everyday tension and reset your week.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80",
    homeService: true,
  },
  {
    id: "deep-tissue-90",
    name: "Deep Tissue (90 min)",
    category: "Massage",
    duration: 90,
    price: 140,
    deposit: 30,
    description: "Targeted, firm pressure on knots and problem areas — for athletes and desk warriors alike.",
    image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=80",
    homeService: true,
  },
  {
    id: "couples-massage",
    name: "Couples Massage",
    category: "Massage",
    duration: 60,
    price: 190,
    deposit: 45,
    description: "Two therapists, side-by-side massage in our candlelit suite.",
    image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1200&q=80",
  },

  // WELLNESS
  {
    id: "scalp-treatment",
    name: "Scalp & Hair Ritual",
    category: "Wellness",
    duration: 60,
    price: 85,
    deposit: 18,
    description: "Deep-cleanse scalp treatment paired with a bespoke mask for hydrated, resilient hair.",
    image: "https://images.unsplash.com/photo-1633681926035-ec1ac984418a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "facial-glow",
    name: "Glow Facial",
    category: "Wellness",
    duration: 60,
    price: 110,
    deposit: 25,
    description: "Cleanse, exfoliate, mask and massage — for a genuine post-holiday glow.",
    image: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "sauna-cold",
    name: "Sauna + Cold Plunge",
    category: "Wellness",
    duration: 60,
    price: 55,
    deposit: 10,
    description: "Three rounds of Finnish sauna and cold plunge, guided by our attendant.",
    image: "https://images.unsplash.com/photo-1613918431703-aa50889e3be3?auto=format&fit=crop&w=1200&q=80",
  },

  // DAY SPA
  {
    id: "spa-half-day",
    name: "Half-Day Spa Escape",
    category: "Day Spa",
    duration: 180,
    price: 260,
    deposit: 60,
    description: "Massage + facial + sauna access, with tea, fruit and a quiet lounge to recover in.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    popular: true,
  },
  {
    id: "spa-full-day",
    name: "Full-Day Spa Ritual",
    category: "Day Spa",
    duration: 360,
    price: 480,
    deposit: 100,
    description: "The full house — 90-min massage, facial, mani-pedi, sauna, and a chef-prepared lunch.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80",
  },

  // HOME SERVICES
  {
    id: "home-cut",
    name: "At-Home Barber Visit",
    category: "Home Services",
    duration: 60,
    price: 120,
    deposit: 30,
    description: "One of our master barbers comes to you — cut, shave and styling, kit included.",
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=80",
    homeService: true,
  },
  {
    id: "home-massage",
    name: "At-Home Massage (60 min)",
    category: "Home Services",
    duration: 60,
    price: 150,
    deposit: 35,
    description: "Portable table, warm oils, calm hands — a full massage in your own space.",
    image: "https://images.unsplash.com/photo-1591343395082-e120087004b4?auto=format&fit=crop&w=1200&q=80",
    homeService: true,
  },
];

export const BRANCHES: Branch[] = [
  { id: "toronto",   city: "Toronto",   country: "Canada",      address: "Ossington district",        hours: "Tue–Sat · 10:00 – 22:00", image: "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?auto=format&fit=crop&w=1200&q=80" },
  { id: "melbourne", city: "Melbourne", country: "Australia",   address: "Fitzroy",                   hours: "Tue–Sat · 10:00 – 21:00", image: "https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=1200&q=80" },
  { id: "zurich",    city: "Zürich",    country: "Switzerland", address: "Kreis 4",                   hours: "Mon–Sat · 09:00 – 20:00", image: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?auto=format&fit=crop&w=1200&q=80" },
  { id: "oslo",      city: "Oslo",      country: "Norway",      address: "Grünerløkka",               hours: "Tue–Sat · 10:00 – 20:00", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80" },
  { id: "amsterdam", city: "Amsterdam", country: "Netherlands", address: "Jordaan",                   hours: "Tue–Sun · 10:00 – 21:00", image: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=1200&q=80" },
  { id: "helsinki",  city: "Helsinki",  country: "Finland",     address: "Punavuori",                 hours: "Tue–Sat · 10:00 – 20:00", image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80" },
  { id: "auckland",  city: "Auckland",  country: "New Zealand", address: "Ponsonby",                  hours: "Tue–Sat · 10:00 – 20:00", image: "https://images.unsplash.com/photo-1595521969432-c6d2c3f2b5b4?auto=format&fit=crop&w=1200&q=80" },
  { id: "dublin",    city: "Dublin",    country: "Ireland",     address: "Creative Quarter",          hours: "Tue–Sat · 10:00 – 21:00", image: "https://images.unsplash.com/photo-1548335528-6ee3ac2c5b9e?auto=format&fit=crop&w=1200&q=80" },
  { id: "stockholm", city: "Stockholm", country: "Sweden",      address: "Södermalm",                 hours: "Tue–Sat · 10:00 – 20:00", image: "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?auto=format&fit=crop&w=1200&q=80" },
  { id: "berlin",    city: "Berlin",    country: "Germany",     address: "Mitte",                     hours: "Tue–Sun · 10:00 – 22:00", image: "https://images.unsplash.com/photo-1587330979470-3016b6702d89?auto=format&fit=crop&w=1200&q=80" },
];

export const AVAILABLE_COUNTRIES = Array.from(new Set(BRANCHES.map((b) => b.country)));
