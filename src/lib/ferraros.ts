// Sample data for the fictional restaurant used in the demo. Not a real business.
export const restaurant = {
  name: "Ferraro's Trattoria",
  street: "412 Linden Avenue",
  city: "Maplewood Heights",
  phoneDisplay: "(555) 014-2290",
  phoneHref: "tel:+15550142290",
  since: 1987,
  rating: 4.8,
  reviewCount: 612,
};

// 0 = Sunday ... 6 = Saturday. Hours in 24h decimal.
export const hours: { day: string; short: string; open: number; close: number }[] = [
  { day: "Sunday", short: "Sun", open: 12, close: 20 },
  { day: "Monday", short: "Mon", open: 11, close: 21 },
  { day: "Tuesday", short: "Tue", open: 11, close: 21 },
  { day: "Wednesday", short: "Wed", open: 11, close: 21 },
  { day: "Thursday", short: "Thu", open: 11, close: 21 },
  { day: "Friday", short: "Fri", open: 11, close: 22 },
  { day: "Saturday", short: "Sat", open: 11, close: 22 },
];

export function formatHour(h: number) {
  const hour = Math.floor(h);
  const mins = Math.round((h - hour) * 60);
  const suffix = hour >= 12 ? "pm" : "am";
  const display = hour % 12 === 0 ? 12 : hour % 12;
  return mins ? `${display}:${String(mins).padStart(2, "0")}${suffix}` : `${display}${suffix}`;
}

export const dishes = [
  {
    name: "Nonna Rosa's Tagliatelle",
    desc: "Hand-cut egg pasta, slow-cooked beef ragù, parmigiano.",
    price: 22,
    img: "/images/after/tagliatelle.jpg",
    alt: "Tagliatelle with slow-cooked beef ragù in a pan",
    tag: "Most ordered",
  },
  {
    name: "Margherita, Wood-Fired",
    desc: "San Marzano tomato, fior di latte, basil, olive oil.",
    price: 17,
    img: "/images/after/margherita.jpg",
    alt: "Wood-fired margherita pizza with fresh basil",
  },
  {
    name: "Linguine alle Vongole",
    desc: "Littleneck clams, garlic, white wine, chili, parsley.",
    price: 26,
    img: "/images/after/vongole.jpg",
    alt: "Linguine with clams, cherry tomatoes and lemon",
  },
  {
    name: "Penne all'Arrabbiata",
    desc: "Spicy tomato, garlic, pecorino. Vegan on request.",
    price: 18,
    img: "/images/after/penne.jpg",
    alt: "Penne arrabbiata topped with grated cheese",
  },
];

export type QuoteService = "dinner" | "catering" | "class";

export const services: {
  id: QuoteService;
  name: string;
  short: string;
  cta: string;
  desc: string;
  facts: string[];
  perPerson: number;
  min: number;
  max: number;
  img: string;
  alt: string;
}[] = [
  {
    id: "dinner",
    name: "Private dinners",
    short: "Private dinner",
    cta: "Price a private dinner",
    desc: "The back room is yours for the evening. Pick a three-course set menu and we handle the table, the wine and the timing.",
    facts: ["10 to 40 guests", "Set menus from $35 per person"],
    perPerson: 35,
    min: 10,
    max: 40,
    img: "/images/after/event-long-table.jpg",
    alt: "Long table set with white linen, wildflowers and glassware for a private dinner",
  },
  {
    id: "catering",
    name: "Catering",
    short: "Catering",
    cta: "Price a catered event",
    desc: "Trays of pasta, antipasti and salads, delivered hot and set up within 10 miles. Serving gear included.",
    facts: ["15 to 150 guests", "From $18 per person"],
    perPerson: 18,
    min: 15,
    max: 150,
    img: "/images/after/catering-buffet.jpg",
    alt: "Catered buffet with chafing dishes and fresh salads",
  },
  {
    id: "class",
    name: "Pasta classes",
    short: "Pasta class",
    cta: "Price a pasta class",
    desc: "Two hours at our counter: make the dough, roll it, cut it, then sit down and eat it with a glass of wine.",
    facts: ["6 to 16 guests", "$65 per person, dinner included"],
    perPerson: 65,
    min: 6,
    max: 16,
    img: "/images/after/pasta-class.jpg",
    alt: "Friends laughing while cooking together at a kitchen counter",
  },
];

export const events = [
  {
    title: "The Alvarez rehearsal dinner",
    kind: "Private dinner, 34 guests",
    text: "Family-style ragù and branzino in the back room, with a separate gluten-free station so nobody had to ask twice.",
    img: "/images/after/banquet.jpg",
    alt: "Banquet table with bright flowers, folded napkins and wine glasses",
  },
  {
    title: "A 50th birthday in the garden",
    kind: "Catering, 45 guests",
    text: "Antipasti boards and three pastas, delivered at noon and served by one. The hosts sat down with everyone else.",
    img: "/images/after/garden-party.jpg",
    alt: "Guests sharing antipasti boards and wine at a wooden garden table",
  },
  {
    title: "Friday team lunch",
    kind: "Group booking, 32 guests",
    text: "One long table on the patio, a fixed price agreed up front, and a single bill at the end.",
    img: "/images/after/group-dinner.jpg",
    alt: "A large group eating together at a long patio table",
  },
];

export const reviews = [
  {
    quote: "Booked a table for six on my phone in under a minute. The tagliatelle is still the best in town.",
    name: "Danielle R.",
    context: "Birthday dinner",
  },
  {
    quote: "We've been coming since the 90s. Same family, same sauce, and now the Sunday supper is a steal.",
    name: "Marco & Ellen P.",
    context: "Regulars since 1994",
  },
  {
    quote: "They handled our office party for 32 people without a hitch. Clear pricing up front, too.",
    name: "Priya S.",
    context: "Private event",
  },
  {
    quote: "Gluten-free pasta that actually tastes like pasta. Staff knew exactly what was in every dish.",
    name: "Owen T.",
    context: "Dietary needs",
  },
  {
    quote: "Cozy, loud in the best way, and the tiramisu is worth the drive on its own.",
    name: "Hannah L.",
    context: "Date night",
  },
  {
    quote: "Ordered pickup on the way home from practice. Ready on time, still hot. Kids were thrilled.",
    name: "Chris D.",
    context: "Family pickup",
  },
];

export const faqs = [
  {
    q: "Do I need a reservation?",
    a: "Walk-ins are always welcome, but Friday and Saturday evenings fill up. Reserving online takes under a minute and holds your table for 15 minutes.",
  },
  {
    q: "Do you have gluten-free, vegetarian or vegan options?",
    a: "Yes. We make gluten-free pasta in-house, and every dish on the menu is labeled. Most of our pastas can be made vegan; just tell your server.",
  },
  {
    q: "Is there parking?",
    a: "Free parking in our lot behind the restaurant, plus street parking on Linden Avenue after 5pm.",
  },
  {
    q: "Can you host a private party or cater an event?",
    a: "Our back room seats up to 40 guests, with set menus from $35 per person. Catering trays are available for pickup or delivery within 10 miles.",
  },
  {
    q: "Are you kid-friendly?",
    a: "Very. We have a kids' menu, high chairs, and crayons on every table. Ask about our Sunday Family Supper.",
  },
];
