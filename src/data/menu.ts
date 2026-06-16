export const menuData = {
  bbqNonVeg: {
    title: "Bar Be Que Non-Veg",
    icon: "🔥",
    color: "#FF6B00",
    hasHalfFull: true,
    items: [
      { name: "Tandoori Chicken", half: 280, full: 420 },
      { name: "White Tandoori Chicken", half: 270, full: 430 },
      { name: "Tandoori Kali Mirch Chicken", half: 280, full: 430 },
      { name: "Murg Malai Tikka", half: 300, full: null },
      { name: "Tandoori Chicken Tikka", half: 260, full: null },
      { name: "Tandoori Leg", half: 150, full: null },
      { name: "Tandoori Afghani Leg", half: 170, full: null },
      { name: "Tandoori Fish Tikka", half: 250, full: null },
    ],
  },
  tawaItems: {
    title: "Tawa Items",
    icon: "🫕",
    color: "#FFB800",
    items: [
      { name: "Tawa Chicken Tikka", price: 200 },
      { name: "Magaz Kali Mirch", price: 190 },
      { name: "Chicken Shami Kabab (4 pcs)", price: 180 },
      { name: "Chicken Shami Kabab (2 pcs)", price: 100 },
    ],
  },
  vegStarters: {
    title: "Veg Starters",
    icon: "🥗",
    color: "#4CAF50",
    items: [
      { name: "Chilli Paneer", price: 220 },
      { name: "Paneer Tikka", price: 220 },
    ],
  },
  vegMainCourse: {
    title: "Veg Main Course",
    icon: "🥘",
    color: "#4CAF50",
    hasHalfFull: true,
    items: [
      { name: "Paneer Butter Masala", half: 170, full: 240 },
      { name: "Kadhai Paneer", half: 170, full: 240 },
      { name: "Handi Paneer", half: 170, full: 240 },
    ],
  },
  nonVegStarters: {
    title: "Non-Veg Starters",
    icon: "🍗",
    color: "#CC1F1F",
    items: [
      { name: "Chilly Chicken", price: 240 },
      { name: "Garlic Chicken", price: 260 },
      { name: "Chicken Lollipop (4 pcs)", price: 280 },
      { name: "Chicken Popcorn", price: 200 },
      { name: "Chicken Seekh Kabab", price: 160 },
      { name: "Chicken Nuggets", price: 150 },
      { name: "Fish Fry (250 gm)", price: 200 },
    ],
  },
  nonVegMainCourse: {
    title: "Non-Veg Main Course",
    icon: "🍛",
    color: "#CC1F1F",
    hasQuarterHalfFull: true,
    items: [
      { name: "Butter Chicken (With Bone)", quarter: 240, half: 420, full: 650 },
      { name: "Butter Chicken (Boneless)", quarter: 260, half: 440, full: 670 },
      { name: "Chicken Curry (With Bone)", quarter: 220, half: 380, full: 650 },
      { name: "Chicken Curry (Boneless)", quarter: 240, half: 400, full: 670 },
      { name: "Kadhai Chicken (With Bone)", quarter: 240, half: 400, full: 670 },
      { name: "Kadhai Chicken (Boneless)", quarter: 260, half: 440, full: 670 },
      { name: "Handi Chicken (With Bone)", quarter: 240, half: 420, full: 650 },
      { name: "Handi Chicken (Boneless)", quarter: 260, half: 440, full: 650 },
      { name: "Chicken Kali Mirch", quarter: 220, half: 380, full: 650 },
      { name: "Mutton Curry", quarter: 250, half: 500, full: 1000 },
    ],
  },
  biryanRice: {
    title: "Biryani Rice",
    icon: "🍚",
    color: "#FFB800",
    items: [
      { name: "Chicken Biryani (Leg & Thigh)", price: 180 },
      { name: "Chicken Tikka Rice (Boneless Thigh)", price: 220 },
      { name: "Egg Rice", price: 180 },
      { name: "Paneer Rice", price: 180 },
      { name: "Plain Biryani Rice", price: 120 },
    ],
  },
  breads: {
    title: "Breads",
    icon: "🫓",
    color: "#FFB800",
    items: [
      { name: "Tandoori Roti", price: 15 },
      { name: "Rumali Roti", price: 10 },
      { name: "Laccha Paratha", price: 30 },
      { name: "Garlic Naan", price: 50 },
      { name: "Plain Naan", price: 30 },
      { name: "Butter Naan", price: 35 },
    ],
  },
  beverages: {
    title: "Beverages",
    icon: "🥤",
    color: "#4FC3F7",
    items: [
      { name: "Soda", price: null },
      { name: "Cold Drink", price: null },
      { name: "Mineral Water", price: null },
    ],
  },
};

export const heroItems = [
  { emoji: "🍗", name: "Tandoori Chicken", tagline: "Smoky & Spiced" },
  { emoji: "🍛", name: "Butter Chicken", tagline: "Rich & Creamy" },
  { emoji: "🍚", name: "Chicken Biryani", tagline: "Fragrant & Royal" },
  { emoji: "🔥", name: "Seekh Kabab", tagline: "Grilled to Perfection" },
  { emoji: "🥘", name: "Kadhai Chicken", tagline: "Bold & Aromatic" },
];

export const restaurantInfo = {
  name: "Singh Chicken",
  tagline: "Taste That Stays With You",
  phone: "7499015681",
  whatsapp: "7499015681",
  address: "Shop No. 4, Opposite Rose Garden Gate, Chain Factory Chauraha, Kanpur Nagar",
  badges: ["100% Fresh & Hygienic", "Best Quality", "Best Taste"],
};
