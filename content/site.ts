// ─────────────────────────────────────────────────────────────────────────────
//  ALL THE TEXT OF THE WEBSITE IS IN THIS FILE.
//
//  Change the words between the "quotes", keep the quotes and the commas.
//  Pictures live in public/art/. To swap one, replace the file and keep its name.
//  Lines that start with // are notes: visitors never see them.
// ─────────────────────────────────────────────────────────────────────────────

export const ARTIST = {
  name: "Maria Meads",
  studio: "Maria Meads Art",
  tagline: "Transmuting the beautiful chaos of existence into colourful creations",
  instagram: "https://www.instagram.com/maria_meads_art/",
  handle: "@maria_meads_art",

  // The address of this website. Search engines and link previews use it.
  website: "https://mariameadsart.com",

  // Your Etsy shop. Search engines learn it is you too.
  etsy: "https://www.etsy.com/shop/MariaMeadsArt",

  // Your WhatsApp number, with the country code. The commission form opens a
  // WhatsApp chat with you, the visitor's message already typed, and the
  // number shows beside the form. Leave it empty to use email or Instagram.
  whatsapp: "+61 478 093 978",

  // Your email, shown beside the form when filled in. If whatsapp is empty,
  // the form opens an email to you instead. If both are empty, it copies the
  // visitor's message and opens a chat with you on Instagram.
  email: "meadsmaria4@gmail.com",

  // Where you work, for example "Painting between Bali and Thailand".
  // While this is empty, the site does not mention a place.
  base: "",
} as const;

export type Series = "Visionary" | "Soul portraits" | "Animals & nature" | "Wearable art";

export const SERIES: readonly Series[] = ["Visionary", "Soul portraits", "Animals & nature", "Wearable art"];

export interface Work {
  /** Short name without spaces, different for every work. */
  slug: string;
  title: string;
  series: Series;
  medium: string;
  /** Width ÷ height of the picture. */
  aspect: number;
  image: string;
  statement: string;
  /** Link to the Etsy listing, if there is one. */
  etsy?: string;

  // Optional. Add any of these lines to a work and they appear on the site:
  //   size: "60 × 75 cm",
  //   year: 2024,
  //   status: "available",     (or "sold", or "commission")
  size?: string;
  year?: number;
  status?: "available" | "sold" | "commission";
}

export const WORKS: readonly Work[] = [
  {
    slug: "resonance",
    title: "Resonance",
    series: "Visionary",
    medium: "Painting",
    aspect: 0.8,
    image: "/art/resonance.jpg",
    statement:
      "The power of music to move us, the ancient frequencies of love and unity running through our veins, fueling all of life and creation.",
    etsy: "https://www.etsy.com/listing/4418197281",
  },
  {
    slug: "balance",
    title: "Balance",
    series: "Visionary",
    medium: "Painting",
    aspect: 0.8,
    image: "/art/balance.jpg",
    statement:
      "Vast wide ocean and majestic creatures of the sea. The harmony of fluidity. Breaking through resistance. Swimming through currents of ebbs and flows. Powerful and strong whilst nurturing gently. Water spirit, wash your love over me.",
    etsy: "https://www.etsy.com/listing/4420884352",
  },
  {
    slug: "sacred-whispers",
    title: "Sacred Whispers",
    series: "Visionary",
    medium: "Painting",
    aspect: 0.707,
    image: "/art/sacred-whispers.jpg",
    statement:
      "Falling through valleys of space and time. Being held by divinity and grace intertwined. Feeling warm mother's presence as she carries me on this ride. Being held in arms of angels, and all the love this world provides.",
    etsy: "https://www.etsy.com/listing/4420905789",
  },
  {
    slug: "gentle-earthling",
    title: "Gentle Earthling",
    series: "Soul portraits",
    medium: "Painting",
    aspect: 0.74,
    image: "/art/gentle-earthling.jpg",
    statement:
      "For the starseeds, the forest bathers, the dreamers, and the ones who feel most at home barefoot on the Earth. A portal for meditation, a protector for your altar, a daily reminder to move softly upon this planet.",
    etsy: "https://www.etsy.com/listing/4420871366",
  },
  {
    slug: "lotus-rising",
    title: "Lotus Rising",
    series: "Soul portraits",
    medium: "Painting on round canvas",
    aspect: 0.755,
    image: "/art/peacock.jpg",
    statement: "A meditating figure above a ring of peacock feathers, river and jungle, with a lotus opening at the base of the circle.",
  },
  {
    slug: "keeper-of-the-waterfall",
    title: "Keeper of the Waterfall",
    series: "Animals & nature",
    medium: "Painting on round canvas",
    aspect: 0.75,
    image: "/art/elephant.jpg",
    statement: "An elephant over a waterfall at sunrise, with two hummingbirds and a ring of daisies closing the circle.",
  },
  {
    slug: "elemental",
    title: "Elemental",
    series: "Visionary",
    medium: "Painting",
    aspect: 0.725,
    image: "/art/elemental.jpg",
    statement:
      "Born in Bali, inspired by the raw building blocks of life: the first sparks of atoms, protons, and energy that form everything we know. Layer by layer, it became a meditation on the foundations of existence, where the elements meet spirit, and creation begins.",
    etsy: "https://www.etsy.com/listing/4420900743",
  },
  {
    slug: "saraswati",
    title: "Saraswati",
    series: "Visionary",
    medium: "Painting",
    aspect: 0.8,
    image: "/art/saraswati.jpg",
    statement: "The goddess of knowledge, music and the arts, seated on her lotus with the veena and her swan.",
    etsy: "https://www.etsy.com/listing/4589042398",
  },
  {
    slug: "sword-of-discernment",
    title: "Sword of Discernment",
    series: "Visionary",
    medium: "Painting",
    aspect: 0.73,
    image: "/art/sword.jpg",
    statement:
      "Rising like a phoenix from the ashes, a warrior reclaims his power. Standing above the earth, he raises a flaming sword towards the sky: a declaration of courage and the freedom to choose his path.",
    etsy: "https://www.etsy.com/listing/4588766048",
  },
  {
    slug: "new-horizons",
    title: "New Horizons",
    series: "Soul portraits",
    medium: "Painting",
    aspect: 1.32,
    image: "/art/new-horizons.jpg",
    statement: "Two women face to face, an open road between them and a lotus sun on the horizon.",
  },
  {
    slug: "soundscape",
    title: "Soundscape",
    series: "Visionary",
    medium: "Work on paper",
    aspect: 0.707,
    image: "/art/soundscape.jpg",
    statement:
      "Music sometimes sends me on a journey through time and space, surrendering to the flows and textures and emotions it stirs in me: floating above the clouds and diving into the depths, melting into the ancient mystery of the frequencies.",
    etsy: "https://www.etsy.com/listing/4564921064",
  },
  {
    slug: "prayer-for-a-new-earth",
    title: "Prayer for a New Earth",
    series: "Visionary",
    medium: "Work on paper",
    aspect: 0.75,
    image: "/art/prayer.jpg",
    statement:
      "For the star seeds, the shadow-walkers, the dreamers, and the ones quietly holding the vision while everything shifts. A portal for meditation, a fierce guardian for your altar, a silent daily vow to birth something kinder from the ashes of the old.",
    etsy: "https://www.etsy.com/listing/4420912168",
  },
  {
    slug: "take-it-easy",
    title: "Take It Easy",
    series: "Wearable art",
    medium: "Hand-painted denim jacket, holographic sequin fringe",
    aspect: 0.667,
    image: "/art/denim-fringe.jpg",
    statement:
      "A one-of-a-kind piece of wearable art, hand-painted and hand-embellished, with a sparkling wing fringe and holographic sequins that catch the light as you dance.",
    etsy: "https://www.etsy.com/listing/4587668176",
  },
  {
    slug: "sparkle-eagle",
    title: "Sparkle Eagle",
    series: "Wearable art",
    medium: "Hand-embellished denim jacket",
    aspect: 0.667,
    image: "/art/denim-eagle.jpg",
    statement:
      "Designed and embellished by hand, inspired by my love for sparkly festival pieces and funky dance floor fashion. Super lightweight denim, great for summer.",
    etsy: "https://www.etsy.com/listing/4587646551",
  },
  {
    slug: "floral-dream",
    title: "Floral Dream",
    series: "Wearable art",
    medium: "Hand-painted high-waisted denim jeans",
    aspect: 0.667,
    image: "/art/denim-floral.jpg",
    statement: "Beautiful high-waisted jeans, painted down one side with ethereal florals and nature. A hand-painted one-of-a-kind piece.",
    etsy: "https://www.etsy.com/listing/4587010892",
  },
];

/** The paintings visitors can paint at the top of the page, in order. */
const HERO_SLUGS = ["resonance", "balance", "sacred-whispers", "gentle-earthling", "elemental", "saraswati", "sword-of-discernment"];

export const HERO_WORKS: readonly Work[] = HERO_SLUGS.map((slug) => WORKS.find((w) => w.slug === slug)).filter(
  (w): w is Work => w !== undefined,
);

export const STATUS_LABEL = {
  available: "Original available",
  sold: "Original sold",
  commission: "Private commission",
} as const;

/** Every painting above that has an Etsy link is also shown in the prints section. */
export const PRINTS: readonly Work[] = WORKS.filter((w) => w.etsy && w.series !== "Wearable art");

export interface Tier {
  name: string;
  size: string;
  note: string;
  /** Optional, for example "$650" and "4–5 weeks". Without them the card says "Price on request". */
  from?: string;
  weeks?: string;
}

export const SOUL_PORTRAIT_TIERS: readonly Tier[] = [
  { name: "Intimate", size: "Small canvas", note: "One figure and the symbols that belong to you" },
  { name: "Signature", size: "Large canvas", note: "A full scene, with your animals and landscape" },
  { name: "Round", size: "Round canvas", note: "A mandala composition inside a circle" },
];

/** The picture before the soul-portrait steps start, and again at the end. */
export const SOUL_PORTRAIT_COVER = {
  image: "/art/gentle-earthling.jpg",
  alt: "Gentle Earthling, a soul portrait in leaves and butterflies",
  caption: "Gentle Earthling · a soul portrait",
};

/** The four steps. Each picture shows while its step is read. */
export const PROCESS = [
  {
    step: "01",
    title: "The listening",
    image: "/art/studio-2.jpg",
    alt: "Finished canvases on easels in front of a window",
    body: "Message me on WhatsApp and I send you ten questions about your story: the places, symbols and colours that hold you.",
  },
  {
    step: "02",
    title: "Sketch & symbols",
    image: "/art/prayer.jpg",
    alt: "Prayer for a New Earth, black and white linework",
    body: "The composition comes first, so the painting means what you need it to mean before a drop of colour.",
  },
  {
    step: "03",
    title: "Layers",
    image: "/art/detail-coral.jpg",
    alt: "Close detail of coral and shell from Balance",
    body: "Colour goes on slowly, layer over layer, until the painting starts to glow.",
  },
  {
    step: "04",
    title: "Unveiling",
    image: "/art/gentle-earthling.jpg",
    alt: "Gentle Earthling, a finished soul portrait",
    body: "Your finished portrait, signed and on its way home to you.",
  },
] as const;

export type CommissionType = "Soul portrait" | "Custom canvas" | "Hand-painted denim";

export const COMMISSION_TYPES: readonly CommissionType[] = ["Soul portrait", "Custom canvas", "Hand-painted denim"];

export const COMMISSION_SIZES: Record<CommissionType, readonly string[]> = {
  "Soul portrait": ["Intimate · Small canvas", "Signature · Large canvas", "Round · Round canvas"],
  "Custom canvas": ["Small", "Medium", "Large", "Not sure yet"],
  "Hand-painted denim": ["Jacket", "Jeans or shorts", "Not sure yet"],
};

export const TIMELINES = ["No rush", "Within 2 months", "For a date · I'll tell you when"] as const;

export const OBJECTS = [
  {
    title: "Ornate Snake woven blanket",
    image: "/art/snake-blanket.jpg",
    note: "Woven cotton with fringed edges",
    etsy: "https://www.etsy.com/listing/4597290219",
  },
  {
    title: "Heart · Universe · Coherence journal",
    image: "/art/journal.jpg",
    note: "Ruled pages, lies flat while you write",
    etsy: "https://www.etsy.com/listing/4596537549",
  },
  {
    title: "Custom hand-painted denim jacket",
    image: "/art/denim-fringe-2.jpg",
    note: "Your design, painted to order",
    etsy: "https://www.etsy.com/listing/4565870340",
  },
] as const;

export const ABOUT = [
  "Maria Meads is a visionary painter. Her canvases are built slowly, layer over layer, into luminous worlds where lions and whales and meditating figures share one breath.",
  "She works across three threads: visionary canvases from her own inner weather, soul portraits, and wearable art for the ones who want to carry colour into the night.",
] as const;

export const STUDIO_GALLERY = [
  { src: "/art/studio-2.jpg", alt: "Finished canvases on easels in front of a window", note: "In the studio" },
  { src: "/art/portrait-1.jpg", alt: "Maria holding her painting Resonance on an outdoor staircase", note: "With Resonance" },
  { src: "/art/detail-coral.jpg", alt: "Close detail of coral and shell from Balance", note: "Balance, detail" },
  { src: "/art/portrait-3.jpg", alt: "Maria smiling, holding a painting with two tigers", note: "Two tigers" },
] as const;

/** Photos of people with their paintings. Ask them first, or delete their line. */
export const COLLECTORS = [
  { image: "/art/collector-peacock.jpg", caption: "Lotus Rising" },
  { image: "/art/collector-elephant.jpg", caption: "Keeper of the Waterfall, on its wall" },
  { image: "/art/collector-night.jpg", caption: "A round canvas and its owner" },
] as const;

export const FAQ = [
  {
    q: "What do you need from me for a soul portrait?",
    a: "Your answers to ten questions about your story, which I send you on WhatsApp. The animals, the landscape and the colours come from them.",
  },
  {
    q: "How long does a commission take?",
    a: "It depends on the size and the detail. Write to me with your idea and I'll tell you before we start.",
  },
  {
    q: "Can you paint a jacket with my own design?",
    a: "Yes. Send me inspiration, or we can create the design together, with your colours, imagery and any wording you'd like.",
  },
  {
    q: "How do I look after painted denim?",
    a: "I use paint mixed with fabric medium and heat-seal the artwork. Hand wash it gently to keep it looking its best.",
  },
] as const;

// ─────────────────────────────────────────────────────────────────────────────
//  SOUL PORTRAIT QUESTIONS
//
//  The page mariameadsart.com/your-soul-portrait. Nothing on the site links to
//  it and Google does not list it: you send the link on WhatsApp. Add
//  ?for= and a first name to greet the person by name, for example
//  mariameadsart.com/your-soul-portrait?for=Anna
//  When they press send, their answers arrive in your WhatsApp as one message.
// ─────────────────────────────────────────────────────────────────────────────

/** The message visitors send you when they tap "Ask about a soul portrait". */
/** The first screen, in Maria's words. The second line of the title shows in her colours. */
export const HERO = {
  title: ["Born to create.", "Made to be free."],
  intro:
    "I’m Maria, a visionary artist and creative spirit who chose freedom and a life devoted to what sets my soul on fire. Inspired by nature, human connection and the magic of the unseen, I create meaningful paintings and personalised Soul Portraits to share beauty with the world and remind us of the magic that exists within and around us.",
};

export const SOUL_PORTRAIT_ASK = "Hi Maria! I'd love a soul portrait. How does it work?";

/** A word or colour visitors can tap to add to an answer. */
export interface Choice {
  label: string;
  /** Shows the choice as a swatch of this colour. */
  colour?: string;
}

export interface SoulQuestion {
  /** A short title. It heads this answer in the WhatsApp message you receive. */
  short: string;
  question: string;
  /** Optional words or colours to tap. Visitors can still write their own. */
  choices?: readonly Choice[];
}

export const SOUL_QUESTIONS: readonly SoulQuestion[] = [
  { short: "Purpose", question: "What does “purpose” mean to you right now?" },
  { short: "Aligned & at peace", question: "When you feel most aligned or at peace, where are you and what are you doing?" },
  {
    short: "Symbols, animals & elements",
    question: "What symbols, animals, or elements (fire, water, mountain, etc.) make you feel strong or grounded?",
    choices: ["Fire", "Water", "Earth", "Air", "Mountain", "Ocean", "Forest", "Moon", "Sun", "Stars", "Lotus", "Wolf", "Eagle", "Lion", "Snake", "Butterfly", "Elephant", "Peacock", "Owl"].map(
      (label) => ({ label }),
    ),
  },
  { short: "My true self", question: "Is there a time in your life when you felt completely connected to your true self? What did that feel like?" },
  { short: "When I lose direction", question: "What motivates or inspires you when you lose direction?" },
  { short: "Calm & inner peace", question: "What brings you a sense of calm and inner peace?" },
  { short: "My soul as a place", question: "If you could describe your soul as a place, what would it look like?" },
  {
    short: "Colours",
    question: "Are there colors that make you feel empowered, safe, or inspired?",
    choices: [
      { label: "Gold", colour: "#e2b04a" },
      { label: "Amber", colour: "#f08a3c" },
      { label: "Coral", colour: "#f0726b" },
      { label: "Rose", colour: "#e86a9a" },
      { label: "Magenta", colour: "#c2459a" },
      { label: "Violet", colour: "#8f63e8" },
      { label: "Indigo", colour: "#4250c0" },
      { label: "Ocean blue", colour: "#2f86c9" },
      { label: "Turquoise", colour: "#3cc3bd" },
      { label: "Emerald", colour: "#2fa36b" },
      { label: "Sage", colour: "#9bb38a" },
      { label: "Earth", colour: "#9a6a44" },
      { label: "Crimson", colour: "#b8323f" },
      { label: "Pearl", colour: "#efe7da" },
      { label: "Silver", colour: "#b9bcc4" },
      { label: "Midnight", colour: "#1d2340" },
    ],
  },
  {
    short: "Qualities to strengthen",
    question: "What values or qualities do you most want to strengthen within yourself right now?",
    choices: ["Courage", "Trust", "Love", "Clarity", "Patience", "Joy", "Freedom", "Compassion", "Creativity", "Self-worth", "Balance", "Strength"].map(
      (label) => ({ label }),
    ),
  },
  { short: "A message from my higher self", question: "If your higher self could send you a message through this painting, what would it say?" },
];
