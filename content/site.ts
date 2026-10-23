// All copy for the single-page site, condensed from the original Wix pages.

export const contact = {
  address: "Tegallalang, Bali 80561, Indonesia",
  email: "javadewaserenity@gmail.com",
  phone: "+65 8737 4887",
  phoneHref: "tel:+6587374887",
  whatsapp: "https://wa.me/6587374887",
  instagram: "https://www.instagram.com/javadewaserenity/",
  tiktok: "https://www.tiktok.com/@javadewaserenity",
};

export const forms = {
  alchemyOfUs: "https://forms.gle/WFimFgM9HaS951rA9",
  sacredAlchemy: "https://forms.gle/pJurSy2DHMzQwcm5A",
  meditation: "https://forms.gle/8PZS567EtXxJJ8eJA",
  prana: `https://wa.me/6587374887?text=${encodeURIComponent(
    "Hi Javadewa, I'd like to pre-book From Prana to Qi (17–19 May 2027).",
  )}`,
  yoga: `https://wa.me/6587374887?text=${encodeURIComponent("Hi Javadewa, I'd like to book a yoga class.")}`,
};

export const nav = [
  { id: "about", label: "About" },
  { id: "retreats", label: "Retreats" },
  { id: "events", label: "Prana to Qi" },
  { id: "yoga", label: "Yoga" },
  { id: "margo", label: "Margo" },
  { id: "stories", label: "Stories" },
  { id: "journal", label: "Journal" },
];

export const hero = {
  title: ["a sacred", "return to", "wholeness"],
  line: "Balinese ritual, Hatha Yoga and holistic healing, in the rice fields of Tegallalang.",
  facts: ["Est. 2018", "Tegallalang, Bali", "Rooted in the Hatha Yoga Pradipika"],
};

export const about = {
  words: [
    { word: "java", meaning: "the island of ritual, culture and spirit" },
    { word: "dewa", meaning: "Sanskrit for the Divine" },
    { word: "javadewa", meaning: "where the divine meets the island" },
  ],
  line: "A sanctuary for body, mind and spirit, set in a boutique resort among rice terraces, rainforest and holy springs.",
  images: [
    { src: "/images/about-aerial.jpg", alt: "Aerial view of the boutique resort among rice fields" },
    { src: "/images/about-hall.jpg", alt: "Balinese dancer in a candle-lit hall" },
    { src: "/images/about-room.jpg", alt: "Private suite with canopy bed" },
    { src: "/images/about-pool.jpg", alt: "Poolside daybed under a Balinese umbrella" },
  ],
};

export type Retreat = {
  id: string;
  title: string;
  meta: string;
  line: string;
  includes: string[];
  price: string;
  priceNote: string;
  extra?: string;
  href: string;
  images: { src: string; alt: string }[];
};

export const retreats: Retreat[] = [
  {
    id: "alchemy-of-us",
    title: "The Alchemy of Us",
    meta: "3 days · 2 nights · private couple tantra",
    line: "A non-sexual journey into intimacy, consent and sacred connection, guided gently, together.",
    includes: [
      "4-star private accommodation",
      "Nourishing meals",
      "Spa with sound bath",
      "Melukat purification ceremony",
      "Temple tour",
      "Return airport transfer",
      "Pre & post-retreat guidance",
    ],
    price: "$2,500",
    priceNote: "per couple",
    href: forms.alchemyOfUs,
    images: [
      { src: "/images/us-blindfold.jpg", alt: "Couple in a blindfolded tantra practice" },
      { src: "/images/us-bodywork.jpg", alt: "Guided embodiment session for a couple" },
      { src: "/images/us-garlands.jpg", alt: "Couple wearing marigold garlands after the retreat" },
    ],
  },
  {
    id: "sacred-alchemy",
    title: "Sacred Alchemy",
    meta: "4 days · 3 nights · Balinese group retreat",
    line: "Mindful yoga, meditative excursions and the Melukat water ritual: release, renew, return to yourself.",
    includes: [
      "4-star private accommodation",
      "Daily yoga & nourishing meals",
      "Guided meditation",
      "Nidra yoga with sound bath",
      "Meditative excursion",
      "Melukat purification ceremony",
      "Temple tour",
      "Return airport transfer",
    ],
    price: "$3,500",
    priceNote: "group of 4",
    extra: "Early bird $650 per person · $1,200 for two",
    href: forms.sacredAlchemy,
    images: [
      { src: "/images/sa-dance.jpg", alt: "Group moving together in a wooden dome shala" },
      { src: "/images/sa-mandala.jpg", alt: "Guests lying around a flower mandala" },
      { src: "/images/sa-group.jpg", alt: "Group yoga around a marigold mandala" },
    ],
  },
];

export const prana = {
  title: "From Prana to Qi",
  subtitle: "The Alchemy Within · 3-day healing retreat",
  practices: ["Mindfulness yoga", "QiGong", "Chakra meditation"],
  date: "17–19 May 2027",
  place: "Ubud, Bali",
  stay: "3 days / 2 nights, all-inclusive",
  price: "$600",
  priceNote: "per person, early bird · $1,100 for two",
  facilitators: [
    { name: "Margo", role: "Yoga & Tantra", src: "/images/margo-tree.jpg" },
    { name: "Leigh", role: "QiGong", src: "/images/leigh.jpg" },
  ],
};

export const meditation = {
  title: "Guided Meditation",
  line: "Breath by breath, into deep presence. Meditation shares its root with medicine: mederi, to heal.",
  price: "From $25",
  meta: "Online · by appointment",
};

export const yoga = {
  title: "you're in safe hands",
  line: "Guided meditation, pranayama, then asanas. All levels welcome.",
  note: "Every class led by a certified teacher, 200-hour YTT minimum.",
  packages: [
    { label: "Single session", price: "$35" },
    { label: "5 sessions", price: "$165" },
    { label: "Gentle starter pack", price: "$88", unit: "per month" },
    { label: "10 sessions", price: "$300" },
    { label: "20 sessions", price: "$600", favourite: true },
  ],
  formats: ["Private & private group, max 8", "Pop-up events", "Special classes by appointment"],
};

export const margo = {
  title: "the heart of javadewa",
  name: "Margo",
  role: "Lead instructor · Hatha Yoga · Tantra facilitator",
  points: [
    "Practising since 2015; left corporate life in 2018 to teach",
    "200-hr TTC, The Yoga Institute, Mumbai, the world's oldest organised yoga centre",
    "Indonesian, shaped by years in Singapore and India",
  ],
  quote: "Each couple arrives carrying their own story, and every one of them is truly enchanting.",
};

export const testimonials = [
  { name: "Chris W.", place: "USA", src: "/images/t-chris.jpg", quote: "This couple tantra experience redefined our relationship. We left feeling more connected and spiritually renewed." },
  { name: "Shilpa & Sanjeev", place: "USA", src: "/images/t-shilpa.jpg", quote: "We call this Tantra in Paradise. The gentle guidance made us feel completely safe, and the retreat was truly transformative." },
  { name: "Lisa B.", place: "USA", src: "/images/t-lisa.jpg", quote: "Truly, I feel at peace. My heart expanded and I feel more in love with my partner." },
  { name: "Dheeraj C.", place: "Singapore", src: "/images/t-dheeraj.jpg", quote: "This place is unreal and magical, a perfect pause. A knowledgeable, passionate teacher who went above and beyond." },
  { name: "Elodie", place: "France", src: "/images/t-elodie.jpg", quote: "Every moment was thoughtfully curated, from arrival to the Melukat ceremony. It shifted something deep inside me." },
  { name: "Priya & JP", place: "India", src: "/images/t-priya.jpg", quote: "It brought us so much more than we expected. We felt safe, seen, and deeply reconnected." },
  { name: "Stella", place: "Indonesia", src: "/images/t-stella.jpg", quote: "Patient, professional guidance, a peaceful stay and delicious meals. Definitely coming back." },
  { name: "Sandy", place: "Indonesia", src: "/images/t-sandy-face.jpg", quote: "Full of loving-kindness, magic and joy, and I made new friends while staying centred with my higher self." },
  { name: "Ana Maria & Lyle", place: "Colombia", src: "/images/t-ana.jpg", quote: "An incredible 3 days. It brought us closer together and deepened our understanding of body, mind and breath." },
];

export const gallery = [
  { src: "/images/gallery-02.jpg", alt: "Women in sarongs at a Balinese shala" },
  { src: "/images/gallery-07.jpg", alt: "Assisted pigeon pose in a garden" },
  { src: "/images/us-couple.jpg", alt: "Couple embracing in golden light" },
  { src: "/images/gallery-08.jpg", alt: "Guests sitting on a rock in the rainforest" },
  { src: "/images/gallery-09.jpg", alt: "Assisted headstand by the pool" },
  { src: "/images/gallery-10.jpg", alt: "Supported shoulder stand" },
];

export const footer = {
  title: "come home to yourself",
  copyright: "©2018 – 2026 javadewa serenity / retreat center",
};
