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
