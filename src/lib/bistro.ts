// Sample content for the fictional restaurant used in the demo. Not a real business.
export const restaurant = {
  name: "Ferraro's Trattoria",
  street: "418 Cornelia Street",
  city: "New York, NY 10014",
  phone: "(212) 555-0148",
  phoneHref: "tel:+12125550148",
};

export const openingHours = [
  ["Monday", "Closed"],
  ["Tuesday to Thursday", "5:00 – 10:30 PM"],
  ["Friday & Saturday", "5:00 – 11:30 PM"],
  ["Sunday", "4:30 – 10:00 PM"],
] as const;

export type Category = {
  id: string;
  name: string;
  note: string;
  img: string;
  alt: string;
  items: [name: string, description: string, price: number][];
};

export const menu: Category[] = [
  {
    id: "antipasti",
    name: "Antipasti",
    note: "Made to share, best with a first glass of something cold.",
    img: "/photos/bruschetta.jpg",
    alt: "Bruschetta with tomato, olives and herbs on a wooden board",
    items: [
      ["Bruschetta al Pomodoro", "Grilled sourdough, vine tomato, black olive, basil", 16],
      ["Burrata", "Roasted peppers, aged balsamic, grilled bread", 22],
      ["Fritto Misto", "Calamari, shrimp, fennel, Calabrian chili aioli", 24],
      ["Polpette della Nonna", "Beef and pork meatballs, slow tomato sauce, pecorino", 19],
      ["Insalata di Finocchio", "Shaved fennel, orange, pistachio, mint", 17],
    ],
  },
  {
    id: "pasta",
    name: "Pasta",
    note: "Rolled and cut every morning in the front window.",
    img: "/photos/carbonara.jpg",
    alt: "Spaghetti carbonara with crisp guanciale in a white bowl",
    items: [
      ["Spaghetti alla Carbonara", "Guanciale, egg yolk, pecorino romano, black pepper", 27],
      ["Linguine alle Vongole", "Littleneck clams, garlic, white wine, chili", 31],
      ["Tagliatelle al Ragù", "Eight-hour beef and pork ragù, parmigiano", 29],
      ["Cacio e Pepe", "Tonnarelli, pecorino, toasted Tellicherry pepper", 25],
      ["Ravioli di Zucca", "Roasted squash, brown butter, sage, amaretti", 28],
    ],
  },
  {
    id: "secondi",
    name: "Secondi",
    note: "From the wood-fired hearth, finished with good olive oil.",
    img: "/photos/bistecca.jpg",
    alt: "Sliced hanger steak with herbs and hand-cut fries",
    items: [
      ["Bistecca al Carbone", "Hanger steak, salsa verde, rosemary fries", 44],
      ["Branzino Intero", "Whole sea bass, lemon, capers, charred escarole", 46],
      ["Pollo al Mattone", "Half chicken under a brick, garlic, chili, jus", 36],
      ["Margherita dal Forno", "San Marzano tomato, fior di latte, basil", 23],
      ["Melanzane alla Parmigiana", "Eggplant, tomato, smoked mozzarella", 28],
    ],
  },
  {
    id: "dolci",
    name: "Dolci",
    note: "Save room. Or order one for the table and pretend to share.",
    img: "/photos/tiramisu.jpg",
    alt: "A square of tiramisu dusted with cocoa",
    items: [
      ["Tiramisù", "Espresso, mascarpone, Marsala, dark cocoa", 15],
      ["Panna Cotta", "Vanilla bean, poached cherries", 14],
      ["Torta di Olio d'Oliva", "Olive oil cake, citrus, whipped crème fraîche", 14],
      ["Affogato", "Fior di latte gelato, hot espresso", 12],
      ["Gelato e Sorbetto", "Three scoops, changes daily", 13],
    ],
  },
  {
    id: "wine",
    name: "Wine",
    note: "Small growers and natural bottles. Prices are by the glass.",
    img: "/photos/bar.jpg",
    alt: "The wooden bar, lined with bottles under warm pendant lamps",
    items: [
      ["Pét-Nat Rosato", "Emilia-Romagna. Wild strawberry, dry, lightly cloudy", 17],
      ["Etna Bianco", "Sicily. Saline, lemon peel, volcanic", 19],
      ["Orange Trebbiano", "Umbria. Apricot skin, tea, a little grip", 18],
      ["Frappato", "Sicily. Light, chilled, sour cherry", 17],
      ["Barbera d'Asti", "Piedmont. Dark plum, bright, made for ragù", 18],
    ],
  },
];

/* Reservations. Availability is made up, but stable for a given day. */

export const DEFAULT_TIME = 19 * 60;

/** Every dinner seating the picker offers, in minutes after midnight. */
export const seatings = Array.from({ length: 11 }, (_, i) => 17 * 60 + i * 30);

export const formatTime = (minutes: number) =>
  `${((Math.floor(minutes / 60) + 11) % 12) + 1}:${String(minutes % 60).padStart(2, "0")} PM`;

export const partyLabel = (n: number) => `${n} ${n === 1 ? "guest" : "guests"}`;

export const isClosed = (d: Date) => d.getDay() === 1;

export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

export const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();

export const nextOpenDay = (today: Date) => {
  const tomorrow = addDays(today, 1);
  return isClosed(tomorrow) ? addDays(tomorrow, 1) : tomorrow;
};

export const formatDate = (d: Date, style: "short" | "long" = "short") =>
  d.toLocaleDateString(
    "en-US",
    style === "short"
      ? { weekday: "short", month: "short", day: "numeric" }
      : { weekday: "long", month: "long", day: "numeric" },
  );

/** The eight seatings closest to the requested time. Some are sold out. */
export function slotsNear(date: Date, time: number) {
  const seed = date.getDate() * 7 + date.getMonth() * 31;
  return seatings
    .map((s, i) => {
      const hash = (seed + i * 13) % 11;
      return { time: hash % 3 === 0 && i > 0 ? s + 15 : s, soldOut: hash === 2 || hash === 7 };
    })
    .sort((a, b) => Math.abs(a.time - time) - Math.abs(b.time - time))
    .slice(0, 8)
    .sort((a, b) => a.time - b.time);
}
