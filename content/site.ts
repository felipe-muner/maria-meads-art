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

  // Optional. More photos of the same work, shown when it is opened, for example
  // the work in its new home:
  //   photos: [{ src: "/art/soul/free-spirit-wall.jpg", alt: "Free Spirit on a cream wall" }],
  photos?: readonly { src: string; alt: string }[];
}

export const WORKS: readonly Work[] = [
  // The order here is the order on the site. The first 14 show straight away; the rest
  // appear when a visitor taps "See more".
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
    photos: [{ src: "/art/visionary/resonance-held.jpg", alt: "Maria holding Resonance on an outdoor staircase" }],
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
    slug: "emergence",
    title: "Emergence",
    series: "Visionary",
    medium: "Painting",
    aspect: 0.675,
    image: "/art/visionary/emergence.jpg",
    statement:
      "The Seed of Life\nFrom the deepest dark, where silence sleeps, where ancient roots entwine beneath, a tiny seed begins to dream, of a distant light it’s never seen.\n\nHeld by the earth, by unseen hands, by endless webs beneath the land, a thousand lives in quiet communion, each one a part of something blooming.\n\nAnd so it reaches, breaks, and grows, through heavy earth, towards the unknown. Not knowing what the world may bring, Only the longing to become something.\n\nAnd aren’t we all these seeds of life? Born from darkness, seeking light. We bend, we break, we rise again, through seasons of both joy and pain.\n\nWe sprout, we grow, we intertwine, our roots entangled through space and time. We learn to flow, to trust, to bend, To bloom, to fall, to bloom again.\n\nAnd when our final petals fall, we give ourselves back to it all. Our bodies feed the roots below, our essence flows where new life grows.\n\nFor nothing here is truly lost, only transformed, whatever the cost. The earth receives what once was given, and life begins again, unwritten.\n\nSo from the darkness, towards the light, we dance our brief and beautiful lives. A thousand forms, one endless sea, of birth and death and eternity.\n\nAnd somewhere deep beneath it all, Another seed awaits the call. To break, to rise, to seek, to be, another breath of infinity. ♾️",
  },
  {
    slug: "light-bearers",
    title: "Light Bearers",
    series: "Visionary",
    medium: "Painting",
    aspect: 0.75,
    image: "/art/visionary/light-bearers.jpg",
    statement:
      "Gentle reminder that we carry our own light.. that even in our darkest moments, something within us continues to shine.\n\nThis painting explores that energy, the light we give and receive, and the invisible threads connecting us to each other and the natural world.\n\nThe three women embody the feminine spirit in its wild, intuitive and free flowing nature. Each moving in her own way, yet connected to the same source.\n\nLight Bearers is a reminder to trust our inner light, to honor the feminine and move with the natural rhythms.",
  },
  // Working title: change it to the real name.
  {
    slug: "golden-serpent",
    title: "Golden Serpent",
    series: "Visionary",
    medium: "Painting",
    aspect: 0.75,
    image: "/art/visionary/golden-serpent.jpg",
    statement: "At first you must suffer in order to feel the depth of beauty that is alive within you.. at first you must die in order to truly live.",
    photos: [{ src: "/art/visionary/golden-serpent-paper.jpg", alt: "Golden Serpent photographed on white" }],
  },
  {
    slug: "prayer-for-a-new-earth",
    title: "Prayer for a New Earth",
    series: "Visionary",
    medium: "Work on paper",
    aspect: 0.709,
    image: "/art/visionary/prayer-colour.jpg",
    statement:
      "For the star seeds, the shadow-walkers, the dreamers, and the ones quietly holding the vision while everything shifts. A portal for meditation, a fierce guardian for your altar, a silent daily vow to birth something kinder from the ashes of the old.",
    etsy: "https://www.etsy.com/listing/4420912168",
    photos: [
      { src: "/art/visionary/prayer-framed.jpg", alt: "Prayer for a New Earth, framed in a room" },
      { src: "/art/prayer.jpg", alt: "Prayer for a New Earth as black and white linework, before the colour" },
    ],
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
  // Working title: change it to the real name.
  {
    slug: "heart-of-roses",
    title: "Heart of Roses",
    series: "Visionary",
    medium: "Painting",
    aspect: 0.751,
    image: "/art/visionary/heart-of-roses.jpg",
    statement: "A woman crowned with red roses, serpents winding through her hair, holding a glowing heart.",
    photos: [{ src: "/art/visionary/heart-of-roses-held.jpg", alt: "A woman in a hat holding Heart of Roses on a wooden staircase" }],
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
    slug: "free-spirit",
    title: "Free Spirit",
    series: "Soul portraits",
    medium: "Painting on round canvas",
    aspect: 1,
    image: "/art/soul/free-spirit.jpg",
    statement:
      "When we are the true expression of who we are, unapologetically, we shine. An ode to the nurturing strength of the majestic elephant and the gentleness of the daisies. Strong but soft feminine energy. Unconditional love.",
    etsy: "https://www.etsy.com/listing/4420939606",
    photos: [
      { src: "/art/soul/free-spirit-at-home.jpg", alt: "A young woman making a heart with her hands beside Free Spirit on her wall" },
      { src: "/art/soul/free-spirit-wall.jpg", alt: "Free Spirit hanging on a cream wall" },
    ],
  },
  {
    slug: "beauty-reflected",
    title: "Beauty Reflected",
    series: "Soul portraits",
    medium: "Painting on round canvas",
    aspect: 1,
    image: "/art/soul/beauty-reflected.jpg",
    statement:
      "Such strength of heart and spirit it takes to dive deep into your wildness. Moments of seeing the universe and yourself in the eyes of another.",
    etsy: "https://www.etsy.com/listing/4420931227",
  },
  {
    slug: "faerie-portal",
    title: "Faerie Portal",
    series: "Soul portraits",
    medium: "Painting on round canvas",
    aspect: 1,
    image: "/art/soul/faerie-portal.jpg",
    statement:
      "For the starseeds, the forest bathers, the dreamers, and the ones who still listen for wings in the moonlight. A portal for meditation, a gentle guardian for your altar, a quiet daily reminder to keep the doors between worlds open and your heart soft.",
    etsy: "https://www.etsy.com/listing/4420894812",
  },
  {
    slug: "lotus-rising",
    title: "Lotus Rising",
    series: "Soul portraits",
    medium: "Painting on round canvas",
    aspect: 0.755,
    image: "/art/peacock.jpg",
    statement: "A meditating figure above a ring of peacock feathers, river and jungle, with a lotus opening at the base of the circle.",
    photos: [{ src: "/art/soul/lotus-rising-held.jpg", alt: "A woman in a hat holding Lotus Rising in the sun" }],
  },
  // Working title: change it to the real name.
  {
    slug: "the-treehouse",
    title: "The Treehouse",
    series: "Soul portraits",
    medium: "Painting on round canvas",
    aspect: 0.75,
    image: "/art/soul/treehouse.jpg",
    statement:
      "A treehouse beside a glowing river under the full moon. A winged spirit rises over the water, a faerie rests on the bank, and friends gather round a fire on the far side.",
    photos: [{ src: "/art/soul/treehouse-held.jpg", alt: "A woman smiling as she holds The Treehouse" }],
  },
  // Working title (the words on the piece): change it to the real name.
  {
    slug: "go-where-you-feel-most-alive",
    title: "Go Where You Feel Most Alive",
    series: "Soul portraits",
    medium: "Painting on handmade paper, wooden hanger",
    aspect: 0.75,
    image: "/art/soul/most-alive-scroll.jpg",
    statement: "A beach at sunset inside a ring of palm leaves and frangipani, with a double spiral rising through it and the words above and below.",
  },
  {
    slug: "call-to-the-wild",
    title: "Call to the Wild",
    series: "Soul portraits",
    medium: "Painting on handmade paper, wooden hanger",
    aspect: 0.75,
    image: "/art/soul/call-to-the-wild.jpg",
    statement: "When the feminine awakens to her true essence, she becomes connected to an ancient kind of wisdom.",
  },
  // Working title: change it to the real name.
  {
    slug: "soul-portrait-jacket",
    title: "Soul Portrait Jacket",
    series: "Soul portraits",
    medium: "Hand-painted denim jacket",
    aspect: 0.75,
    image: "/art/soul/denim-jacket.jpg",
    statement: "A soul portrait painted by hand across the back of a denim jacket: a rising sun, a butterfly and a lotus, to wear close.",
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
    slug: "dragon-tiger",
    title: "Dragon Tiger",
    series: "Wearable art",
    medium: "Hand-painted denim jacket",
    aspect: 0.678,
    image: "/art/wear/dragon-tiger.jpg",
    size: "Men's M · Women's M–L",
    statement:
      "A bold design of dragon and tiger for protection and strength. A one-of-a-kind piece of wearable art, hand-painted and hand-embellished, to bring colour and personality to festivals, raves and everyday adventures.",
    etsy: "https://www.etsy.com/listing/4616884351",
  },
  {
    slug: "sun-and-moon",
    title: "Sun & Moon",
    series: "Wearable art",
    medium: "Hand-painted denim jacket",
    aspect: 0.677,
    image: "/art/wear/sun-and-moon.jpg",
    size: "Men's M · Women's M–L",
    statement:
      "A beautiful earthy design. A one-of-a-kind piece of wearable art, hand-painted and hand-embellished, to bring colour and personality to festivals, raves and everyday adventures.",
    etsy: "https://www.etsy.com/listing/4616875241",
  },
  {
    slug: "golden-dragon",
    title: "Golden Dragon",
    series: "Wearable art",
    medium: "Hand-painted denim jacket",
    aspect: 0.676,
    image: "/art/wear/golden-dragon.jpg",
    size: "Men's M · Women's M–L",
    statement:
      "Oriental-style panels and golden dragon embellishments. A one-of-a-kind piece of wearable art, hand-painted and hand-embellished, to bring colour and personality to festivals, raves and everyday adventures.",
    etsy: "https://www.etsy.com/listing/4616852412",
  },
  {
    slug: "freebird",
    title: "Freebird",
    series: "Wearable art",
    medium: "Hand-painted denim jacket with fringe",
    aspect: 0.682,
    image: "/art/wear/freebird.jpg",
    size: "Men's M · Women's M–L",
    statement:
      "A psychedelic design and sparkling wing fringe with holographic sequins that catch the light as you dance. One of a kind, hand-painted and hand-embellished.",
    etsy: "https://www.etsy.com/listing/4558643034",
  },
  {
    slug: "blue-lagoon",
    title: "Blue Lagoon",
    series: "Wearable art",
    medium: "Hand-painted denim jacket",
    aspect: 0.676,
    image: "/art/wear/blue-lagoon.jpg",
    size: "Women's M–L",
    statement: "A psychedelic design with hand-sewn embroidery framing the back. One of a kind, hand-painted and hand-embellished.",
    etsy: "https://www.etsy.com/listing/4573357967",
  },
  {
    slug: "untamed",
    title: "Untamed",
    series: "Wearable art",
    medium: "Hand-painted vintage denim jacket",
    aspect: 0.678,
    image: "/art/wear/untamed.jpg",
    statement:
      "A hand-painted zebra jacket, embellished with beaded wings for extra funky impact. Vintage dark denim in a fitted semi-crop style: totally one of a kind, never to be remade.",
    etsy: "https://www.etsy.com/listing/4560938052",
  },
  // Working title: change it to the real name.
  {
    slug: "luna-moth",
    title: "Luna Moth",
    series: "Wearable art",
    medium: "Hand-painted denim jacket",
    aspect: 0.691,
    image: "/art/wear/luna-moth.jpg",
    statement: "A luna moth inside a heart, held by roots and leaves, with the phases of the moon running down the back.",
  },
  // Working title: change it to the real name.
  {
    slug: "copper-wings",
    title: "Copper Wings",
    series: "Wearable art",
    medium: "Hand-beaded denim jacket",
    aspect: 0.667,
    image: "/art/wear/copper-wings.jpg",
    statement: "Copper beadwork spread like wings across the shoulders of a light denim jacket.",
  },
  // Working title: change it to the real name.
  {
    slug: "rainbow-falls",
    title: "Rainbow Falls",
    series: "Wearable art",
    medium: "Hand-painted denim jacket with fringe",
    aspect: 0.678,
    image: "/art/wear/rainbow-falls.jpg",
    statement: "A waterfall painted down the back, with a fall of rainbow fringe across one shoulder.",
  },
  // Working title: change it to the real name.
  {
    slug: "violet-bloom-jeans",
    title: "Violet Bloom",
    series: "Wearable art",
    medium: "Hand-painted flared jeans",
    aspect: 0.398,
    image: "/art/wear/violet-bloom-jeans.jpg",
    statement: "Flared jeans painted down the leg with violet blooms and curling leaves.",
  },
  // Working title: change it to the real name.
  {
    slug: "island-time",
    title: "Island Time",
    series: "Wearable art",
    medium: "Hand-painted denim jacket",
    aspect: 0.562,
    image: "/art/wear/island-time.jpg",
    statement: "A monkey lounges in a beach chair with a cocktail, under palm trees and a red sun, with bananas painted across the shoulders.",
  },
  // Working title: change it to the real name.
  {
    slug: "blossom-shorts",
    title: "Blossom Shorts",
    series: "Wearable art",
    medium: "Hand-painted denim shorts",
    aspect: 0.461,
    image: "/art/wear/blossom-shorts.jpg",
    statement: "Cut-off denim shorts with a little landscape of pink blossom trees and green hills.",
  },
  // Working title: change it to the real name.
  {
    slug: "cosmic-flow-jeans",
    title: "Cosmic Flow",
    series: "Wearable art",
    medium: "Hand-painted black jeans",
    aspect: 0.341,
    image: "/art/wear/cosmic-flow-jeans.jpg",
    statement: "Black jeans with purple, gold and pink currents flowing down one leg.",
  },
  // Working title: change it to the real name.
  {
    slug: "cowrie-waves",
    title: "Cowrie Waves",
    series: "Wearable art",
    medium: "Hand-painted denim jacket, cowrie shells",
    aspect: 0.579,
    image: "/art/wear/cowrie-waves.jpg",
    statement: "Black and white waves ripple down the back and sleeve, edged with a row of cowrie shells.",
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
const HERO_SLUGS = ["resonance", "balance", "sacred-whispers", "gentle-earthling", "elemental", "sword-of-discernment"];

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

// Soul portrait pictures live in public/art/soul/.

/** The main soul-portrait picture, shown before the steps start. */
export const SOUL_PORTRAIT_COVER = {
  image: "/art/soul/two-tigers.jpg",
  alt: "A soul portrait: a meditating figure glowing between two tigers, in a carved golden frame",
  caption: "A soul portrait",
};

/** The four steps. Each picture shows while its step is read. */
export const PROCESS = [
  {
    step: "01",
    title: "The listening",
    image: "/art/soul/gentle-earthling.jpg",
    alt: "Gentle Earthling, a soul portrait of a woman crowned with horns, leaves and butterflies",
    body: "Message me on WhatsApp and I send you ten questions about your story: the places, symbols and colours that hold you.",
  },
  {
    step: "02",
    title: "Sketch & symbols",
    image: "/art/soul/sketch.jpg",
    alt: "Pencil sketch for a soul portrait: sacred geometry, a spiral and roots",
    body: "The composition comes first, so the painting means what you need it to mean before a drop of colour.",
  },
  {
    step: "03",
    title: "Layers",
    image: "/art/soul/two-tigers-easel.jpg",
    alt: "The two tigers soul portrait on the easel",
    body: "Colour goes on slowly, layer over layer, until the painting starts to glow.",
  },
  {
    step: "04",
    title: "Unveiling",
    image: "/art/soul/treehouse-held.jpg",
    alt: "A woman smiling as she holds her finished round soul portrait",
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
  "I’m Maria, a visionary artist with a curious mind and a free spirit. I’ve spent the past 13 years travelling the world, following my heart and finding inspiration in different cultures, people and ways of living. I’ve always been drawn to a life beyond the conventional, where freedom, creativity and exploration come first. My art is a reflection of this journey, carrying pieces of the places I’ve been, the things I’ve experienced and the person I’ve become along the way.",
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
  { image: "/art/collector-elephant.jpg", caption: "Free Spirit, on its wall" },
] as const;

/**
 * Testimonials: a photo of the client with their piece, and their own words, kept exactly as they wrote them.
 * The first one is the first on the page. To add one, copy a block and put the photo in public/art/testimonials/.
 */
export const TESTIMONIALS = [
  {
    name: "Emma",
    piece: "Soul portrait",
    photo: "/art/soul/treehouse-held.jpg",
    alt: "Emma at home, holding her round soul portrait",
    words:
      "I have a little foldable Thai cushion on the floor for tarot readings, journaling, just alone time in general. I put the painting right across from it propped up on an old tarot book my aunt gave me. It’s always there as a gentle reminder of who I am. The colours are so comforting and it blends into my home magically. I love it, thank you Maria!",
  },
  {
    name: "Will",
    piece: "Soul portrait on a denim jacket",
    photo: "/art/testimonials/will-jacket.jpg",
    alt: "Will on the beach at sunset, wearing the jacket with their soul portrait painted on the back",
    words: "I love my jacket, I get so many questions when I wear it.. it’s a great conversation starter! And totally unique to me.",
  },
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
  photo: {
    image: "/art/maria-at-work.jpg",
    alt: "Maria at work: painting by the water, on a round canvas and on denim, at her stall of paintings, and holding Resonance",
    width: 1086,
    height: 1448,
  },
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

/* Words and colours to tap, shared by the question sets. */
const ELEMENTS: readonly Choice[] = ["Fire", "Water", "Earth", "Air", "Mountain", "Ocean", "Forest", "Moon", "Sun", "Stars", "Lotus", "Wolf", "Eagle", "Lion", "Snake", "Butterfly", "Elephant", "Peacock", "Owl"].map(
  (label) => ({ label }),
);
const COLOURS: readonly Choice[] = [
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
];
const QUALITIES: readonly Choice[] = ["Courage", "Trust", "Love", "Clarity", "Patience", "Joy", "Freedom", "Compassion", "Creativity", "Self-worth", "Balance", "Strength"].map(
  (label) => ({ label }),
);

/** A soul portrait of yourself. */
export const SOUL_QUESTIONS: readonly SoulQuestion[] = [
  { short: "Purpose", question: "What does “purpose” mean to you right now?" },
  { short: "Aligned & at peace", question: "When you feel most aligned or at peace, where are you and what are you doing?" },
  {
    short: "Symbols, animals & elements",
    question: "What symbols, animals, or elements (fire, water, mountain, etc.) make you feel strong or grounded?",
    choices: ELEMENTS,
  },
  { short: "My true self", question: "Is there a time in your life when you felt completely connected to your true self? What did that feel like?" },
  { short: "When I lose direction", question: "What motivates or inspires you when you lose direction?" },
  { short: "Calm & inner peace", question: "What brings you a sense of calm and inner peace?" },
  { short: "My soul as a place", question: "If you could describe your soul as a place, what would it look like?" },
  { short: "Colours", question: "Are there colors that make you feel empowered, safe, or inspired?", choices: COLOURS },
  { short: "Qualities to strengthen", question: "What values or qualities do you most want to strengthen within yourself right now?", choices: QUALITIES },
  { short: "A message from my higher self", question: "If your higher self could send you a message through this painting, what would it say?" },
];

/** A soul portrait as a gift for someone you love. */
export const GIFT_QUESTIONS: readonly SoulQuestion[] = [
  { short: "Purpose & meaning", question: "What do you believe gives this person a sense of purpose and meaning in life?" },
  { short: "Most themselves", question: "When do you see them most aligned, at peace or truly themselves? Where are they and what are they doing?" },
  {
    short: "Symbols, animals & elements",
    question: "What symbols, animals or natural elements (fire, water, mountains, etc.) remind you of them or represent their spirit?",
    choices: ELEMENTS,
  },
  {
    short: "A moment they shone",
    question: "Can you recall a moment when you witnessed them radiating happiness, strength or authenticity? What made that moment special?",
  },
  { short: "What keeps them going", question: "What inspires or motivates them, particularly during challenging moments in their life?" },
  { short: "Comfort & calm", question: "What brings them a sense of comfort, calm and inner peace?" },
  { short: "Their soul as a place", question: "If you could describe their soul as a place, what would it look and feel like?" },
  { short: "Colours", question: "Are there any colours that they feel drawn to, or that you feel capture their energy and essence?", choices: COLOURS },
  {
    short: "Qualities I admire",
    question: "What qualities do you most admire in them, and what would you love to see them embrace or strengthen within themselves?",
    choices: QUALITIES,
  },
  { short: "A message for them", question: "If you could weave a heartfelt message into this painting for them to carry throughout their life, what would it say?" },
];

/** A soul portrait of a couple. */
export const COUPLE_QUESTIONS: readonly SoulQuestion[] = [
  {
    short: "Our place",
    question:
      "When you think about your relationship, is there a place that comes to mind? It could be somewhere special to you, or somewhere imagined. Tell me what it looks and feels like.",
  },
  {
    short: "A memory of us",
    question:
      "What’s a memory of the two of you that you’d love to have woven into the painting? Tell me the little details you remember—what was around you, the time of day, what you were wearing, anything that stands out.",
  },
  {
    short: "Nature for each of us",
    question:
      "If you could choose something from nature to represent each of you, what would you choose and why? It could be an animal, a flower, a tree, the sea, the sun… whatever feels like you.",
  },
  {
    short: "Objects with meaning",
    question:
      "Are there any objects that hold meaning in your relationship? Something you’ve kept, given each other, collected, or always seem to have around you. I’d love to know the story behind them.",
  },
  {
    short: "An ordinary moment of love",
    question:
      "What does an ordinary moment of love look like between you? Something small that I might notice if I spent a day with you—the way you sit together, a familiar touch, or something one of you always does for the other.",
  },
  {
    short: "Colours, textures & light",
    question:
      "What colours do you associate with each other? And are there any colours, textures or kinds of light that feel like your relationship as a whole?",
    choices: COLOURS,
  },
  {
    short: "What we came through",
    question:
      "Is there something you’ve come through together that you’d like the painting to honour? If an image comes to mind when you think about it, tell me—even if you can’t explain why.",
  },
  {
    short: "Only our closest know",
    question:
      "What’s something about the two of you that only your closest people would know? A silly side, an inside joke, a shared obsession, or a little world you disappear into together. Are there any images or details that belong to that?",
  },
  {
    short: "Dreaming & building",
    question: "What are you dreaming of or building together? If you could put a little glimpse of that future into the painting, what would you want to see?",
  },
  {
    short: "That’s so us",
    question:
      "What would make you look at this painting and think, “That’s so us”? It might be a feeling, a symbol, or a tiny detail. And is there anything you’d rather I leave out?",
  },
];

export const SOUL_PORTRAIT_KINDS = ["self", "gift", "couple"] as const;
export type SoulPortraitKind = (typeof SOUL_PORTRAIT_KINDS)[number];

/** The three question pages. Each is hidden: Maria sends its link on WhatsApp. */
export interface SoulPortraitForm {
  /** The page's address on the site. */
  path: string;
  /** Its name, in the header and in the links between the three pages. */
  label: string;
  /** Shows under the link preview when Maria sends it on WhatsApp. */
  preview: string;
  /** Under "Hello Anna," on the first screen, first visit and coming back. */
  invite: string;
  welcomeBack: string;
  /** The opening words, one string per paragraph. */
  intro: readonly string[];
  nameLabel: string;
  namePlaceholder: string;
  /** Only for a gift: asks who the portrait is for. */
  recipient?: { label: string; placeholder: string };
  /** The first line of the WhatsApp message Maria receives. */
  opening: (name: string, recipient: string) => string;
  /** Heads the read-through: "Your story, Anna." The name is their first name, or both names for a couple. */
  story: (name: string, recipient: string) => string;
  image: { src: string; alt: string; caption: string; width: number; height: number };
  questions: readonly SoulQuestion[];
}

export const SOUL_PORTRAITS: Record<SoulPortraitKind, SoulPortraitForm> = {
  self: {
    path: "/your-soul-portrait",
    label: "Soul portrait",
    preview: "Ten questions about the places, symbols and colours that hold you. Maria paints your soul portrait from your answers.",
    invite: "let’s begin your portrait.",
    welcomeBack: "your story is waiting.",
    intro: [
      "Ten questions about the places, symbols and colours that hold you. There are no right answers: write the way you would talk to a friend, a few words or a few lines. I paint your portrait from what you tell me.",
    ],
    nameLabel: "Your name",
    namePlaceholder: "So I know whose story this is",
    opening: (name) => `Hi Maria, it's ${name}! Here are my answers for my soul portrait ✨`,
    story: (name) => `Your story${name ? `, ${name}` : ""}.`,
    image: { src: "/art/soul/two-tigers.jpg", alt: "A soul portrait: a meditating figure between two tigers, in a carved golden frame", caption: "A soul portrait", width: 1085, height: 1449 },
    questions: SOUL_QUESTIONS,
  },
  gift: {
    path: "/your-soul-portrait/gift",
    label: "A soul portrait gift",
    preview: "Ten questions about someone you love. Maria paints their soul portrait from your answers.",
    invite: "let’s paint someone you love.",
    welcomeBack: "their story is waiting.",
    intro: [
      "Ten questions about the person you love: the places, symbols and colours that hold them. There are no right answers: write the way you would talk about them to a friend. I paint their portrait from what you tell me.",
    ],
    nameLabel: "Your name",
    namePlaceholder: "So I know who the gift is from",
    recipient: { label: "Who is it for?", placeholder: "Their name" },
    opening: (name, recipient) => `Hi Maria, it's ${name}! Here are my answers for a soul portrait gift${recipient ? ` for ${recipient}` : ""} 🎁`,
    story: (_name, recipient) => (recipient ? `${recipient}’s story.` : "Their story."),
    image: { src: "/art/soul/lotus-rising-held.jpg", alt: "A woman in a hat holding her round soul portrait in the sun", caption: "Lotus Rising · a soul portrait", width: 1600, height: 1200 },
    questions: GIFT_QUESTIONS,
  },
  couple: {
    path: "/your-soul-portrait/couple",
    label: "Couples soul portrait",
    preview: "Ten questions about the two of you. Maria paints your couples soul portrait from your answers.",
    invite: "let’s paint the two of you.",
    welcomeBack: "your story is waiting.",
    intro: [
      "Before I begin your painting, I’d love to get a feel for who you are together. These questions help me find the colours, imagery and little details that will make it yours.",
      "You don’t need to come up with anything poetic. Sometimes the smallest, most ordinary detail gives me the most inspiration. You can answer together, or separately if you’d like me to hear both perspectives.",
    ],
    nameLabel: "Your names",
    namePlaceholder: "Both names, or just yours if answering separately",
    opening: (name) => `Hi Maria, it's ${name}! Here are our answers for our couples soul portrait 💞`,
    story: (name) => `Your story${name ? `, ${name}` : ""}.`,
    image: { src: "/art/soul/beauty-reflected.jpg", alt: "Beauty Reflected, a lioness and a woman above water, on a round canvas", caption: "Beauty Reflected · a soul portrait", width: 1600, height: 1600 },
    questions: COUPLE_QUESTIONS,
  },
};
