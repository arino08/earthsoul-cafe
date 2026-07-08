import type { IconName } from "@/components/icons";

export type MenuItem = {
  name: string;
  desc?: string;
  price: number;
  tag?: "bestseller" | "new" | "chef's pick";
  veg?: boolean;
};

export type MenuCategory = {
  name: string;
  icon: IconName;
  items: MenuItem[];
};

export const business = {
  name: "Earth Soul Café",
  tagline: "Where nature meets nourishment",
  description:
    "Organic brews, wood-fired pizzas and soul-warming comfort food — crafted with love in a leafy, sunlit space. We are more than just a café; we are a community.",

  phone: "919999999999",
  siteUrl: "https://earthsoulcafe.vercel.app",
  address: "Earth Soul Café, Ground Floor, Green Valley Complex, Andheri West, Mumbai 400058",
  mapQuery: "Earth Soul Cafe, Andheri West, Mumbai",
  hours: [
    { days: "Mon – Fri", time: "8:00 am – 11:00 pm" },
    { days: "Sat – Sun", time: "9:00 am – 11:30 pm" },
  ],
  openNote: "Open today · closes 11:00 pm",
  instagram: "earthsoulcafe",

  heroBadges: ["4.7 on Google", "100% Organic", "Pet Friendly"],

  story: [
    {
      title: "Explore our menu",
      desc: "Browse seasonal specials and all-time favourites — all organic, all soul.",
    },
    {
      title: "Book your table",
      desc: "Reserve your spot in our leafy, sunlit space in just a few clicks.",
    },
    {
      title: "We start crafting",
      desc: "Your food is prepped with love and the freshest local ingredients.",
    },
  ],

  features: [
    {
      title: "Farm-to-fork",
      desc: "Ingredients sourced daily from local organic farms. Taste the difference.",
      icon: "leaf" as IconName,
    },
    {
      title: "Personal touch",
      desc: "Customise anything — oat milk, extra avocado, gluten-free. Just tell us.",
      icon: "chat" as IconName,
    },
    {
      title: "Community first",
      desc: "We host local musicians, artists, and workshops every weekend.",
      icon: "bolt" as IconName,
    },
  ],

  stats: [
    { value: 100, suffix: "%", label: "organic ingredients used" },
    { value: 40, suffix: "+", label: "local farm partners" },
    { value: 5, suffix: "k+", label: "happy customers" },
  ],

  menu: [
    {
      name: "Coffee & Brews",
      icon: "chai",
      items: [
        { name: "Pour Over Single Origin", desc: "Ethiopian Yirgacheffe, bright & floral", price: 220, veg: true, tag: "bestseller" },
        { name: "Matcha Oat Latte", desc: "Ceremonial grade, creamy oat foam", price: 250, veg: true, tag: "new" },
        { name: "Classic Cappuccino", desc: "Double shot, velvety microfoam", price: 180, veg: true },
        { name: "Cold Brew Tonic", desc: "Sparkling tonic, citrus twist", price: 240, veg: true },
        { name: "Turmeric Golden Latte", desc: "Anti-inflammatory, with honey & cinnamon", price: 200, veg: true },
      ],
    },
    {
      name: "Bowls & Salads",
      icon: "snack",
      items: [
        { name: "Açaí Power Bowl", desc: "Granola, banana, mixed berries, chia seeds", price: 350, veg: true, tag: "bestseller" },
        { name: "Mediterranean Quinoa Bowl", desc: "Feta, olives, sundried tomatoes, hummus", price: 380, veg: true },
        { name: "Grilled Chicken Poke Bowl", desc: "Brown rice, avocado, sesame dressing", price: 420, veg: false, tag: "chef's pick" },
        { name: "Kale Caesar Salad", desc: "Crispy chickpeas, cashew parm, sourdough croutons", price: 320, veg: true },
      ],
    },
    {
      name: "Wood-Fired Pizzas",
      icon: "toast",
      items: [
        { name: "Garden Veggie Pizza", desc: "Broccoli, peppers, feta, olives on sourdough crust", price: 420, veg: true, tag: "bestseller" },
        { name: "Truffle Mushroom Pizza", desc: "Wild mushrooms, truffle oil, mozzarella", price: 480, veg: true, tag: "chef's pick" },
        { name: "BBQ Chicken Pizza", desc: "Smoky BBQ, red onion, jalapeños", price: 450, veg: false },
        { name: "Margherita Classica", desc: "San Marzano tomatoes, fresh basil, buffalo mozzarella", price: 380, veg: true },
      ],
    },
    {
      name: "Desserts",
      icon: "dessert",
      items: [
        { name: "Raw Cacao Brownie", desc: "Vegan, gluten-free, served warm", price: 220, veg: true, tag: "bestseller" },
        { name: "Coconut Panna Cotta", desc: "With passion fruit coulis", price: 280, veg: true, tag: "new" },
        { name: "Banana Bread Pudding", desc: "With salted caramel & vanilla gelato", price: 320, veg: true },
      ],
    },
  ] as MenuCategory[],

  testimonials: [
    {
      quote: "The matcha latte here is the best I've had outside Japan. And the vibe — it's like sitting in a greenhouse! Absolutely magical.",
      name: "Neha R.",
      area: "Bandra, Mumbai",
    },
    {
      quote: "Their garden pizza is amazing quality. The ingredients are so fresh, and the staff is incredibly welcoming. This is how food should work.",
      name: "Arjun K.",
      area: "Andheri West",
    },
    {
      quote: "My dogs are welcome, the coffee is incredible, and the açaí bowl is life-changing. Earth Soul is my second home now.",
      name: "Priya M.",
      area: "Juhu, Mumbai",
    },
  ],
};

export type Business = typeof business;
