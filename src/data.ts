export interface MenuItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  subCategory?: string;
  isVeg: boolean;
  description: string;
  tags?: string[];
  options?: { name: string; price: number }[];
}

export interface ShopInfo {
  id: string;
  name: string;
  tagline: string;
  rating: number;
  reviews: number;
  deliveryTime: string;
  averageCost: string;
  bannerImage: string;
  accentColor: string;
  bgGradient: string;
  featured: string[];
  timing: string;
  locationDetails: string;
  contact: string;
}

export const SHOPS: Record<string, ShopInfo> = {
  cafe: {
    id: "cafe",
    name: "Metro Cafe",
    tagline: "Authentic Irani Chai & Fresh Bakery Delights",
    rating: 4.8,
    reviews: 1240,
    deliveryTime: "5-10 mins",
    averageCost: "₹50 for one",
    bannerImage: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800",
    accentColor: "from-amber-600 to-amber-800",
    bgGradient: "bg-amber-50/50",
    featured: ["Irani Chai (Full)", "Osmania Biscuits", "Metro Special Sweet Paan"],
    timing: "6:00 AM - 11:30 PM",
    locationDetails: "Metro Street, Shop No. 4, Opposite Exit Gate 1",
    contact: "+91 98765 43210"
  },
  "icecream&shakes": {
    id: "icecream&shakes",
    name: "Milky Waves & Waffles",
    tagline: "Premium Ice Creams, Shakes, Waffles & Mojitos",
    rating: 4.9,
    reviews: 1850,
    deliveryTime: "10-15 mins",
    averageCost: "₹150 for one",
    bannerImage: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800",
    accentColor: "from-pink-500 to-rose-600",
    bgGradient: "bg-pink-50/40",
    featured: ["Belgium Dark Chocolate", "Sizzling Brownie", "Nutella Brownie Shake", "Hazelnut Spread Waffle"],
    timing: "11:00 AM - 1:00 AM",
    locationDetails: "Metro Street, Shop No. 12, Next to Biryani House",
    contact: "+91 98765 43211"
  },
  biryani: {
    id: "biryani",
    name: "House of Biryanis",
    tagline: "The Ultimate Royal Biryani Experience & Chinese Starters",
    rating: 4.7,
    reviews: 2430,
    deliveryTime: "15-20 mins",
    averageCost: "₹250 for one",
    bannerImage: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=800",
    accentColor: "from-emerald-600 to-green-800",
    bgGradient: "bg-emerald-50/40",
    featured: ["Chicken Dum Biryani (Full)", "Chicken 65", "Kaju Fried Rice"],
    timing: "12:00 PM - 11:30 PM",
    locationDetails: "Metro Street, Shop No. 1, Main Crossing",
    contact: "+91 98765 43212"
  },
  "pizza_burger": {
    id: "pizza_burger",
    name: "Pizzas & Burgers Hub",
    tagline: "Gourmet Woodfired Pizzas, Burgers & Sizzling Pastas",
    rating: 4.6,
    reviews: 1560,
    deliveryTime: "12-18 mins",
    averageCost: "₹180 for one",
    bannerImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800",
    accentColor: "from-orange-500 to-red-600",
    bgGradient: "bg-orange-50/40",
    featured: ["Super Pizza Combo", "Chicken Special Pizza", "Chicken Special Burger"],
    timing: "11:00 AM - Midnight",
    locationDetails: "Metro Street, Shop No. 8, Central Arcade",
    contact: "+91 98765 43213"
  }
};

export const MENU_ITEMS: Record<string, MenuItem[]> = {
  cafe: [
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
  ],
  "icecream&shakes": [
    // Plain Milk Shakes (Plain vs Thick Shakes option)
    { 
      id: "s-milkshakes", 
      name: "Milk Shakes (Standard)", 
      price: 100, 
      category: "Classic Milk Shakes", 
      isVeg: true, 
      description: "Creamy vanilla-based milkshakes. Available in Standard (₹100) or Premium Thick (₹150).",
      options: [
        { name: "Milk Shake", price: 100 },
        { name: "Thick Shake", price: 150 }
      ],
      tags: ["Vanilla", "Strawberry", "Butterscotch", "Chocolate", "Oreo", "Kitkat", "Mango", "Blueberry", "Pista", "Cookie cream", "Litchee", "Banana", "Pineapple"]
    },
    
    // Ice Cream Shakes Category A
    { 
      id: "s-ice-shakes-a", 
      name: "Fruit & Classic Ice Cream Shakes", 
      price: 170, 
      category: "Premium Shakes", 
      isVeg: true, 
      description: "Made with double scoops of gourmet ice cream. Choose flavor in options. Thick upgrade available (+₹50).",
      options: [
        { name: "Milk Shake", price: 170 },
        { name: "Thick Shake", price: 220 }
      ],
      tags: ["Butterscotch", "Mango", "Blueberry", "Strawberry", "Chikoo", "Blackcurrant", "Sitaphal", "Coconut", "Kiwi"]
    },

    // Ice Cream Shakes Category B (Chocolate & Nutty Specials)
    { 
      id: "s-ice-shakes-b", 
      name: "Nutty & Chocolate Ice Cream Shakes", 
      price: 170, 
      category: "Premium Shakes", 
      isVeg: true, 
      description: "Rich, decadent chocolate and nutty shakes. Choose flavor in options.",
      options: [
        { name: "Milk Shake", price: 170 },
        { name: "Thick Shake", price: 220 }
      ],
      tags: ["Chocolate", "Chocochips", "Cookie cream", "Almond", "Kulfi", "American Nuts", "Brownie", "Redvelvet", "Spanish Delight", "Swisscake", "Fig & Honey", "Fruity Bonanza"]
    },

    // Ice Cream Shakes Category C (Super Premium)
    { 
      id: "s-ice-shakes-c", 
      name: "Super Premium Shakes", 
      price: 200, 
      category: "Premium Shakes", 
      isVeg: true, 
      description: "Exclusive top-tier shakes. Choose flavor.",
      options: [
        { name: "Milk Shake", price: 200 },
        { name: "Thick Shake", price: 250 }
      ],
      tags: ["Belgium Dark Chocolate", "Coffee", "Biscoff"]
    },

    // Mojitos (Mint Refreshers & Fruit Infusions)
    { id: "s-moj-blue", name: "Blue Mint Mojito", price: 99, category: "Mojitos & Refreshers", isVeg: true, description: "Chilled blue curacao syrup with freshly squeezed lime, mint leaves, and sparkling soda." },
    { id: "s-moj-green", name: "Green Mint Mojito", price: 99, category: "Mojitos & Refreshers", isVeg: true, description: "Classic fresh mint, lime slices, sugar syrup, and soda over crushed ice." },
    { id: "s-moj-lime", name: "Green Lime Mojito", price: 99, category: "Mojitos & Refreshers", isVeg: true, description: "Tangy sweet lime cooler with real lemon extract and carbonated sparkle." },
    { id: "s-moj-lychee", name: "Lychee Fruit Mojito", price: 99, category: "Mojitos & Refreshers", isVeg: true, description: "Exotic lychee pulp infused with fresh mint leaves, lime, and chilled soda." },
    { id: "s-moj-strawberry", name: "Strawberry Fruit Mojito", price: 99, category: "Mojitos & Refreshers", isVeg: true, description: "Succulent strawberry puree blended with lime juice, mint, and soda." },
    { id: "s-moj-blueberry", name: "Blueberry Fruit Mojito", price: 120, category: "Mojitos & Refreshers", isVeg: true, description: "Anti-oxidant rich real blueberry extract, muddled mint, lime, and double-fizz soda." },

    // Waffles
    { 
      id: "s-waf-classic", 
      name: "Classic Waffle", 
      price: 80, 
      category: "Waffle Menu", 
      isVeg: true, 
      description: "Crispy freshly-baked waffle dusted with powdered sugar. Layer upgrade available.",
      options: [
        { name: "Single Layer", price: 80 },
        { name: "Double Layer", price: 150 }
      ],
      tags: ["White Chocolate", "Milk Chocolate", "Dark Chocolate", "Strawberry"]
    },
    { 
      id: "s-waf-choco", 
      name: "Choco Lust Waffle", 
      price: 100, 
      category: "Waffle Menu", 
      isVeg: true, 
      description: "Waffle overloaded with rich chocolate sauces and sprinkles.",
      options: [
        { name: "Single Layer", price: 100 },
        { name: "Double Layer", price: 180 }
      ],
      tags: ["Hazelnut Spread", "Milk Overload", "Dark Overload", "White Overload"]
    },

    // Ice Cream Scoops
    { 
      id: "s-scoop-classic", 
      name: "Classic Ice Cream Scoop", 
      price: 40, 
      category: "Ice Cream Scoops", 
      isVeg: true, 
      description: "Single scoop of classic flavors. Upgrade to large bowl (+₹40).",
      options: [
        { name: "Regular Scoop", price: 40 },
        { name: "Large Bowl", price: 80 }
      ],
      tags: ["Vanilla", "Strawberry", "Butterscotch", "Pista", "Chocolate", "Orange", "Mango", "Kesar Pista Badam", "Black Currant", "Cookie Cream"]
    },
    { 
      id: "s-scoop-premium", 
      name: "Premium Ice Cream Scoop", 
      price: 50, 
      category: "Ice Cream Scoops", 
      isVeg: true, 
      description: "Gourmet rich ice cream recipes. Choose flavor.",
      options: [
        { name: "Regular Scoop", price: 50 },
        { name: "Large Bowl", price: 100 }
      ],
      tags: ["Chikoo", "Sitaphal", "Tender Coconut", "Blueberry", "Redvelvet", "Kulfi", "Almond", "American Nuts", "Swisscake", "Spanish Delight", "Fig & Honey", "Choco chips", "Bon Bon", "Dark Chocolate", "Kiwi", "Coffee", "Biscoff"]
    },
    { id: "s-topping", name: "Extra Toppings Add-on", price: 10, category: "Ice Cream Scoops", isVeg: true, description: "Add high-quality toppings: Chocochips, Sprinkles, Choco Syrup, Almond, Cashew, or Caramel." },

    // Brownies
    { id: "s-brownie-plain", name: "Chocolate Brownie", price: 100, category: "Brownie Specials", isVeg: true, description: "Warm, fudgy, decadent chocolate brownie loaded with walnut bits." },
    { id: "s-brownie-ice", name: "Chocolate Brownie with Icecream", price: 150, category: "Brownie Specials", isVeg: true, description: "Fudgy warm chocolate brownie served with a scoop of vanilla bean ice cream." },
    { id: "s-brownie-sizzling", name: "Sizzling Brownie", price: 180, category: "Brownie Specials", isVeg: true, description: "Sizzling hot plate with fresh brownie, vanilla scoop, drenched in sizzling hot fudge." },
    { 
      id: "s-brownie-shake", 
      name: "Brownie Thick Shake", 
      price: 200, 
      category: "Brownie Specials", 
      isVeg: true, 
      description: "Brownie slices blended directly with ice cream into an ultra-thick premium shake.",
      options: [
        { name: "Milk Shake", price: 200 },
        { name: "Thick Shake", price: 240 }
      ],
      tags: ["Nutella Brownie", "Chocolate Brownie", "Choco Chips Brownie", "Oreo Brownie"]
    }
  ],
  biryani: [
    // Biryani Chicken Dum
    { 
      id: "b-chicken-dum", 
      name: "Chicken Dum Biryani", 
      price: 200, 
      category: "Biryanis", 
      isVeg: false, 
      description: "Richly spiced Basmati rice cooked with tender marinated chicken. Hyderabadi specialty.",
      options: [
        { name: "Full", price: 200 },
        { name: "Couple", price: 350 },
        { name: "Family Pack", price: 550 },
        { name: "Jumbo Pack", price: 799 },
        { name: "Plain Rice Only", price: 100 }
      ]
    },
    // Chicken Fry Biryani
    { 
      id: "b-chicken-fry", 
      name: "Chicken Fry Piece Biryani", 
      price: 250, 
      category: "Biryanis", 
      isVeg: false, 
      description: "Basmati Biryani rice served topped with crispy fried spiced chicken joints.",
      options: [
        { name: "Full", price: 250 },
        { name: "Couple", price: 400 },
        { name: "Family Pack", price: 650 },
        { name: "Jumbo Pack", price: 850 }
      ]
    },
    // Other Biryanis
    { 
      id: "b-mutton", 
      name: "Mutton Dum Biryani", 
      price: 350, 
      category: "Biryanis", 
      isVeg: false, 
      description: "Succulent mutton chunks layered with long-grain basmati rice and signature spices.",
      options: [
        { name: "Full Portion", price: 350 },
        { name: "Couple Portion", price: 600 }
      ]
    },
    { 
      id: "b-prawns", 
      name: "Prawns Biryani", 
      price: 300, 
      category: "Biryanis", 
      isVeg: false, 
      description: "Fresh coastal prawns cooked in masala gravy, layered with frothed aromatic rice.",
      options: [
        { name: "Full Portion", price: 300 },
        { name: "Couple Portion", price: 550 }
      ]
    },
    { 
      id: "b-fish", 
      name: "Fish Biryani", 
      price: 300, 
      category: "Biryanis", 
      isVeg: false, 
      description: "Spiced boneless fish cubes nested in delicious dum-cooked biryani rice.",
      options: [
        { name: "Full Portion", price: 300 },
        { name: "Couple Portion", price: 550 }
      ]
    },
    { 
      id: "b-paneer", 
      name: "Paneer Biryani (Veg)", 
      price: 250, 
      category: "Biryanis", 
      isVeg: true, 
      description: "Creamy marinated paneer blocks simmered with spices and layered with fragrant rice.",
      options: [
        { name: "Full Portion", price: 250 },
        { name: "Couple Portion", price: 400 }
      ]
    },

    // Chinese Items
    { id: "b-chinese-veg-fried", name: "Veg Fried Rice", price: 120, category: "Chinese Delights", isVeg: true, description: "Stir-fried rice tossed with colorful bell peppers, carrots, and sweet beans in soy sauce." },
    { id: "b-chinese-veg-noodles", name: "Veg Noodles", price: 120, category: "Chinese Delights", isVeg: true, description: "Wok-tossed noodles with crunchy fresh julienned garden vegetables and mild spices." },
    { id: "b-chinese-kaju-fried", name: "Kaju Fried Rice", price: 150, category: "Chinese Delights", isVeg: true, description: "Premium fried rice tossed with toasted cashews and aromatic white pepper." },
    { id: "b-chinese-egg-fried", name: "Egg Fried Rice", price: 100, category: "Chinese Delights", isVeg: false, description: "Quick stir-fried rice loaded with scrambled egg and green onions." },
    { id: "b-chinese-egg-noodles", name: "Egg Noodles", price: 100, category: "Chinese Delights", isVeg: false, description: "Classic noodles wok-tossed with fresh egg layers and Chinese seasonings." },
    { id: "b-chinese-chk-fried", name: "Chicken Fried Rice", price: 120, category: "Chinese Delights", isVeg: false, description: "Fried rice seasoned with fried chicken shreds, egg, and fresh garlic." },
    { id: "b-chinese-chk-noodles", name: "Chicken Noodles", price: 120, category: "Chinese Delights", isVeg: false, description: "Savoury noodles tossed with diced tender chicken breast pieces and soy base." },

    // Starters
    { id: "b-start-veg-manch", name: "Veg Manchurian", price: 140, category: "Starters & Appetizers", isVeg: true, description: "Deep fried vegetable balls tossed in rich sweet, sour and hot manchurian gravy." },
    { id: "b-start-crispy-corn", name: "Crispy Corn", price: 180, category: "Starters & Appetizers", isVeg: true, description: "Deep-fried sweet corn kernels tossed with spices, coriander, and lemon splash." },
    { id: "b-start-baby-corn", name: "Crispy Baby Corn", price: 200, category: "Starters & Appetizers", isVeg: true, description: "Golden fried tender baby corn fingers glazed in spiced tangy dry sauce." },
    { id: "b-start-chk-manch", name: "Chicken Manchurian", price: 140, category: "Starters & Appetizers", isVeg: false, description: "Crispy chicken chunks glazed in classic dry dark soy-garlic manchurian sauce." },
    { id: "b-start-chk-65", name: "Chicken 65", price: 200, category: "Starters & Appetizers", isVeg: false, description: "Fiery, deep-fried chicken cubes seasoned with red chillies, curry leaves and yoghurt." },
    { id: "b-start-chk-lollipop", name: "Chicken Lollipops (6 Pcs)", price: 260, category: "Starters & Appetizers", isVeg: false, description: "Fleshy chicken drumettes shaped into lollipops, coated in crisp batter and deep fried." },
    { id: "b-start-crispy-chk", name: "Crispy Chicken Dry", price: 260, category: "Starters & Appetizers", isVeg: false, description: "Sliced chicken tenders dusted in crunchy crumbs, wok-tossed in sweet and spicy chili oils." }
  ],
  "pizza_burger": [
    // Pizzas
    { id: "p-chk-tandoori", name: "Chicken Tandoori Pizza", price: 160, category: "Woodfired Pizzas", isVeg: false, description: "Topped with smoky tandoori chicken, red onions, coriander, and premium mozzarella." },
    { id: "p-chk-peri", name: "Chicken Peri Peri Pizza", price: 160, category: "Woodfired Pizzas", isVeg: false, description: "Spiced peri-peri shredded chicken, bell peppers, hot chilies, and creamy cheese." },
    { id: "p-chk-bbq", name: "Chicken BBQ Pizza", price: 160, category: "Woodfired Pizzas", isVeg: false, description: "Sweet and smoky BBQ base sauce, grilled chicken pieces, and caramelized onions." },
    { id: "p-chk-mexican", name: "Chicken Mexican Pizza", price: 160, category: "Woodfired Pizzas", isVeg: false, description: "Spicy Mexican marinara sauce, grilled chicken, jalapenos, sweet corn, and olives." },
    { id: "p-chk-schez", name: "Chicken Schezwan Pizza", price: 160, category: "Woodfired Pizzas", isVeg: false, description: "Wok-cooked spicy schezwan chicken, spring onion greens, and premium cheese." },
    { id: "p-chk-spec", name: "Chicken Special Pizza", price: 180, category: "Woodfired Pizzas", isVeg: false, description: "Loaded with double chicken cubes, triple cheese melt, and fresh bell peppers." },

    { id: "p-veg-paneer", name: "Veg Paneer Pizza", price: 150, category: "Woodfired Pizzas", isVeg: true, description: "Topped with spiced paneer blocks, diced capsicum, onions, and stringy mozzarella." },
    { id: "p-veg-tandoori", name: "Veg Tandoori Pizza", price: 150, category: "Woodfired Pizzas", isVeg: true, description: "Indian-style tandoori marinated baby corn, capsicum, tomatoes, and paneer." },
    { id: "p-veg-peri", name: "Veg Peri Peri Pizza", price: 150, category: "Woodfired Pizzas", isVeg: true, description: "Spicy peri-peri drizzle, mushrooms, paneer cubes, and colorful bell peppers." },
    { id: "p-veg-schez", name: "Veg Schezwan Pizza", price: 150, category: "Woodfired Pizzas", isVeg: true, description: "Spicy garlic schezwan base, baby corn, spring onions, capsicum, and melted cheese." },
    { id: "p-veg-mexican", name: "Veg Mexican Pizza", price: 150, category: "Woodfired Pizzas", isVeg: true, description: "Authentic Mexican beans, salsa drizzle, fresh sweet corn, jalapenos, and ripe olives." },
    { id: "p-veg-spec", name: "Veg Special Pizza", price: 170, category: "Woodfired Pizzas", isVeg: true, description: "Loaded with all green garden veggies, olives, paneer, and double mozzarella base." },

    // Burgers
    { id: "p-burg-chk-schez", name: "Chicken Schezwan Burger", price: 99, category: "Gourmet Burgers", isVeg: false, description: "Spicy fried chicken patty dressed with spicy schezwan mayo and crisp lettuce." },
    { id: "p-burg-chk-tand", name: "Chicken Tandoori Burger", price: 99, category: "Gourmet Burgers", isVeg: false, description: "Smokey tandoori grilled chicken patty, fresh mint yogurt spread, sliced tomatoes." },
    { id: "p-burg-chk-peri", name: "Chicken Peri Peri Burger", price: 99, category: "Gourmet Burgers", isVeg: false, description: "Juicy chicken patty seasoned with African peri-peri spices and hot sauce." },
    { id: "p-burg-chk-cheese", name: "Chicken Cheese Burger", price: 119, category: "Gourmet Burgers", isVeg: false, description: "Crispy chicken patty with an extra slice of English cheddar cheese and standard burger sauce." },
    { id: "p-burg-chk-spec", name: "Chicken Special Burger", price: 129, category: "Gourmet Burgers", isVeg: false, description: "Double crispy chicken patties, melted cheese injection, pickles, and chef's special herbs." },

    { id: "p-burg-veg-tand", name: "Veg Tandoori Burger", price: 79, category: "Gourmet Burgers", isVeg: true, description: "Smashed spiced potato-veggie patty, tandoori marinade spread, and fresh onion rings." },
    { id: "p-burg-veg-peri", name: "Veg Peri Peri Burger", price: 79, category: "Gourmet Burgers", isVeg: true, description: "Crunchy potato-peas patty dusted with hot peri-peri mix and dynamic house dressing." },
    { id: "p-burg-veg-schez", name: "Veg Schezwan Burger", price: 79, category: "Gourmet Burgers", isVeg: true, description: "Deep-fried veggie patty topped with schezwan stir-fry sauce and shredded iceberg." },
    { id: "p-burg-veg-cheese", name: "Veg Cheese Burger", price: 99, category: "Gourmet Burgers", isVeg: true, description: "Crunchy double-veg patty topped with processed cheddar cheese and mayonnaise." },
    { id: "p-burg-veg-spec", name: "Veg Special Burger", price: 109, category: "Gourmet Burgers", isVeg: true, description: "Double premium veggie patties, cheese infusion, caramelized onions, and chef's dip." },

    // Sandwiches
    { id: "p-sand-chk-tand", name: "Chicken Tandoori Sandwich", price: 109, category: "Grilled Sandwiches", isVeg: false, description: "Pulled tandoori roasted chicken in high-fiber multigrain toasted bread." },
    { id: "p-sand-chk-peri", name: "Chicken Peri Peri Sandwich", price: 109, category: "Grilled Sandwiches", isVeg: false, description: "Hot shredded peri-peri chicken, garlic mayo, and bell peppers grilled together." },
    { id: "p-sand-chk-cheese", name: "Chicken Cheese Sandwich", price: 109, category: "Grilled Sandwiches", isVeg: false, description: "Shredded chicken dressed in creamy cheddar cheese sauce, grilled golden brown." },
    { id: "p-sand-chk-schez", name: "Chicken Schezwan Sandwich", price: 119, category: "Grilled Sandwiches", isVeg: false, description: "Stir-fried chicken tossed in fiery schezwan sauce and fresh green chillies." },
    { id: "p-sand-chk-spec", name: "Chicken Special Sandwich", price: 129, category: "Grilled Sandwiches", isVeg: false, description: "Triple layered club sandwich loaded with grilled chicken, cheese melt, fried egg, and fresh veggies." },

    { id: "p-sand-veg-tand", name: "Veg Tandoori Sandwich", price: 99, category: "Grilled Sandwiches", isVeg: true, description: "Grilled cottage cheese and baby corn marinated in spiced yogurt and coriander." },
    { id: "p-sand-veg-peri", name: "Veg Peri Peri Sandwich", price: 99, category: "Grilled Sandwiches", isVeg: true, description: "Diced capsicum, onions, and corn seasoned with hot peri-peri spices." },
    { id: "p-sand-veg-paneer", name: "Veg Paneer Sandwich", price: 99, category: "Grilled Sandwiches", isVeg: true, description: "Creamy spiced paneer bhurji stuffed in white bread and grilled crisp." },
    { id: "p-sand-veg-schez", name: "Veg Schezwan Sandwich", price: 99, category: "Grilled Sandwiches", isVeg: true, description: "Hot chopped capsicum, cabbage, and paneer with schezwan chili sauce." },
    { id: "p-sand-veg-cheese", name: "Veg Cheese Sandwich", price: 119, category: "Grilled Sandwiches", isVeg: true, description: "Overloaded sweet corn, paneer cubes, and sliced mozzarella, grilled to crisp perfection." },
    { id: "p-sand-veg-spec", name: "Veg Special Sandwich", price: 129, category: "Grilled Sandwiches", isVeg: true, description: "Triple decker house special sandwich with roasted vegetables, cheese spread, and mint pesto." },

    // Pasta
    { id: "p-pas-chk-white", name: "Chicken White Sauce Pasta", price: 160, category: "Italian Pastas", isVeg: false, description: "Penne pasta, grilled chicken strips, broccoli, tossed in rich, creamy bechamel cheese sauce." },
    { id: "p-pas-chk-red", name: "Chicken Red Sauce Pasta", price: 160, category: "Italian Pastas", isVeg: false, description: "Penne pasta and chicken cubes tossed in tangy, herbs-infused tomato arrabbiata sauce." },
    { id: "p-pas-chk-green", name: "Chicken Green Sauce Pasta", price: 160, category: "Italian Pastas", isVeg: false, description: "Penne pasta, chicken cubes tossed in creamy spinach and basil pesto sauce." },
    { id: "p-pas-chk-wc", name: "Chicken White Cheese Pasta", price: 170, category: "Italian Pastas", isVeg: false, description: "Decadent cream-bechamel pasta baked with mozzarella and shredded roasted chicken." },
    { id: "p-pas-chk-rc", name: "Chicken Red Cheese Pasta", price: 170, category: "Italian Pastas", isVeg: false, description: "Baked arrabbiata penne pasta loaded with shredded chicken and liquid cheddar melt." },
    { id: "p-pas-chk-gc", name: "Chicken Green Cheese Pasta", price: 170, category: "Italian Pastas", isVeg: false, description: "Creamy basil-garlic pesto baked with extra olives, chicken slices, and mozzarella topping." },

    { id: "p-pas-veg-white", name: "Veg White Sauce Pasta", price: 140, category: "Italian Pastas", isVeg: true, description: "Penne pasta, carrots, bell peppers, broccoli tossed in smooth white bechamel sauce." },
    { id: "p-pas-veg-green", name: "Veg Green Sauce Pasta", price: 140, category: "Italian Pastas", isVeg: true, description: "Fresh penne pasta tossed in garlic, basil leaves, spinach, walnuts, and fresh olive oil." },
    { id: "p-pas-veg-red", name: "Veg Red Sauce Pasta", price: 140, category: "Italian Pastas", isVeg: true, description: "Tangy tomato marinara sauce, red chili flakes, penne, and sautéed capsicum." },
    { id: "p-pas-veg-wc", name: "Veg White Cheese Pasta", price: 150, category: "Italian Pastas", isVeg: true, description: "Baked bechamel pasta with loaded corn, mushrooms, and strings of mozzarella cheese." },
    { id: "p-pas-veg-gc", name: "Veg Green Cheese Pasta", price: 150, category: "Italian Pastas", isVeg: true, description: "Basil pesto baked with olives, sweet corn, paneer cubes, and thick cheese layer." },
    { id: "p-pas-veg-rc", name: "Veg Red Cheese Pasta", price: 150, category: "Italian Pastas", isVeg: true, description: "Baked red sauce pasta filled with sauteed onions, capsicum, olives, and double cheese." },

    // Sides & Fries
    { id: "p-side-chk-nuggets", name: "Chicken Nuggets (8 Pcs)", price: 140, category: "Sides & Fries", isVeg: false, description: "Crispy breaded bite-sized chicken breast nuggets served with garlic dip." },
    { id: "p-side-veg-nuggets", name: "Veg Nuggets (8 Pcs)", price: 120, category: "Sides & Fries", isVeg: true, description: "Bite-sized mixed vegetable, cheese, and potato nuggets fried to high-crunch." },
    { 
      id: "p-side-fries", 
      name: "French Fries", 
      price: 80, 
      category: "Sides & Fries", 
      isVeg: true, 
      description: "Crispy salted potato fries. Select size and flavor.",
      options: [
        { name: "Regular Small", price: 80 },
        { name: "Peri Peri Small", price: 90 },
        { name: "Regular Medium", price: 100 },
        { name: "Peri Peri Medium", price: 110 },
        { name: "Regular Large", price: 130 },
        { name: "Peri Peri Large", price: 140 }
      ]
    },

    // Special Combo
    { id: "p-combo-super", name: "Super Pizza Combo Offer", price: 220, category: "Value Combos", isVeg: true, description: "1 Personal Pizza (Veg/Chicken) + Portion of Golden French Fries + 1 Chilled Soft Drink. Save ₹80!", tags: ["Best Seller", "Combo"] }
  ]
};
