import chaiImg from "../images/cafe/chai.jpg";
import biscuitsImg from "../images/cafe/biscuits.jpg";
import samosaImg from "../images/cafe/somosa.jpg";
import milkshakeImg from "../images/shakes/milkshake.jpg";

export const CAFE_MENU_ITEMS = [
    // Bakery Items
    { id: "c-osmania", name: "Osmania Biscuits", price: 5, category: "Bakery Items", isVeg: true, description: "Classic salty-sweet Hyderabad specialty biscuit, perfect companion for Irani Chai." },
    { id: "c-samosa-plate", name: "Samosa (Plate)", price: 20, category: "Bakery Items", isVeg: true, description: "Two crispy, golden-fried potato samosas served with tangy chutney." },
    { id: "c-aloo-samosa", name: "Aloo Samosa", price: 20, category: "Bakery Items", isVeg: true, description: "Classic individual spiced potato-stuffed samosa." },
    { id: "c-egg-puff", name: "Egg Puff", price: 25, category: "Bakery Items", isVeg: false, description: "Flaky puff pastry stuffed with spiced boiled egg halves." },
    { id: "c-curry-puff", name: "Curry Puff", price: 25, category: "Bakery Items", isVeg: true, description: "Flaky puff pastry filled with delicious spiced mixed vegetables." },
    { id: "c-cream-bun", name: "Cream Bun", price: 20, category: "Bakery Items", isVeg: true, description: "Soft sweet bun filled with fresh sweet cream." },
    
    // Tea Items
    { id: "c-irani-full", name: "Irani Chai (Full)", price: 20, category: "Tea Items", isVeg: true, description: "Rich, creamy, and slow-brewed authentic Hyderabadi Irani chai." },
    { id: "c-irani-single", name: "Irani Chai (Single)", price: 15, category: "Tea Items", isVeg: true, description: "Single shot of our famous rich and slow-brewed creamy Irani chai." },
    { id: "c-allam-bellam", name: "Allam Bellam Chai", price: 25, category: "Tea Items", isVeg: true, description: "Spiced ginger (Allam) tea sweetened with organic jaggery (Bellam)." },
    { id: "c-allam-chai", name: "Allam Chai (Ginger Tea)", price: 20, category: "Tea Items", isVeg: true, description: "Invigorating hot tea brewed with fresh crushed ginger." },
    { id: "c-bellam-chai", name: "Bellam Chai (Jaggery)", price: 20, category: "Tea Items", isVeg: true, description: "Hot aromatic tea sweetened with healthy jaggery." },
    { id: "c-special-chai", name: "Metro Special Chai", price: 20, category: "Tea Items", isVeg: true, description: "Our house special cardamom and saffron infused milk tea." },

    // Special Teas & Drinks
    { id: "c-badam-tea", name: "Badam Tea", price: 25, category: "Special Teas & Drinks", isVeg: true, description: "Warm milk infused with premium almond paste, saffron, and cardamom." },
    { id: "c-pista-badam", name: "Pista Badam Milk", price: 25, category: "Special Teas & Drinks", isVeg: true, description: "Nourishing hot milk beverage loaded with pistachios and almonds." },
    { id: "c-rose-milk", name: "Rose Milk", price: 25, category: "Special Teas & Drinks", isVeg: true, description: "Chilled, refreshing milk sweetened with high-grade organic rose syrup." },
    { id: "c-coffee", name: "Filter Coffee", price: 25, category: "Special Teas & Drinks", isVeg: true, description: "Strong and aromatic South Indian style frothed filter coffee." },
    { id: "c-boost", name: "Boost Milk", price: 25, category: "Special Teas & Drinks", isVeg: true, description: "Active nourishment milk mixed with Boost energy powder." },
    { id: "c-horlicks", name: "Horlicks Milk", price: 25, category: "Special Teas & Drinks", isVeg: true, description: "Classic warm comforting milk with malted Horlicks." },
    { id: "c-masala-dikashan", name: "Masala Dikashan (Black)", price: 15, category: "Special Teas & Drinks", isVeg: true, description: "Strong spiced black tea decoction, loaded with immunity boosters." },

    // Metro's Special Sweet Paan
    { id: "c-sweet-paan", name: "Metro's Special Sweet Paan", price: 30, category: "Metro Special", isVeg: true, description: "A refreshing digestif made with betel leaf, gulkand, sweet fennel, and dry fruits." }
  ];

export const CAFE_CAROUSEL_SLIDES = [
  {
    image: chaiImg,
    badge: "Signature",
    title: "Authentic Irani Chai",
  },
  {
    image: biscuitsImg,
    badge: "Fresh Bakery",
    title: "Freshly Baked Snacks",
  },
  {
    image: samosaImg,
    badge: "Hot & Crispy",
    title: "Traditional Samosa",
  },
];

export const CAFE_IMAGE_MAP: Record<string, string> = {
  "irani chai (full)": chaiImg,
  "irani chai (single)": chaiImg,
  "allam bellam": chaiImg,
  "allam chai": chaiImg,
  "bellam chai": chaiImg,
  "metro special chai": chaiImg,
  "badam tea": chaiImg,
  "pista badam": chaiImg,
  "rose milk": milkshakeImg,
  "coffee": chaiImg,
  "boost": milkshakeImg,
  "horlicks": milkshakeImg,
  "masala dikashan (black)": chaiImg,
  "metro's special sweet paan": biscuitsImg,
  "osmania biscuits": biscuitsImg,
  "samosa (plate)": samosaImg,
  "aloo samosa": samosaImg,
  "egg puff": samosaImg,
  "cream bun": biscuitsImg,
  "curry puff": samosaImg,
};

export function getCafeImage(itemName: string, fallback: string) {
  return CAFE_IMAGE_MAP[itemName.toLowerCase()] ?? fallback;
}
