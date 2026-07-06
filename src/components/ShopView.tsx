import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, Star, Coffee, Sparkles, Utensils, Award, Cookie, Cake, Layers, ChevronRight, Flame, Leaf, Clock, ChefHat, Search } from "lucide-react";
import { ShopInfo } from "../data";
import chaiImg from "../../images/chai.jpg";
import biscuitsImg from "../../images/biscuits.jpg";
import samosaImg from "../../images/somosa.jpg";

import scoopsImg from "../../images/scoops.jpg";
import milkshakeImg from "../../images/milkshake.jpg";
import waffleImg from "../../images/waffle.jpg";

import biryaniImg from "../../images/chicken biryani.jpg";
import indoorCricketImg from "../../images/indoor cricket.jpg";

interface ShopViewProps {
  shop: ShopInfo;
  onBackToStreet: () => void;
}

const ItemCardPlaceholder = ({ className }: { className?: string }) => (
  <div className={`rounded-xl overflow-hidden flex-shrink-0 bg-[#efeded] border border-neutral-200 shadow-inner flex items-center justify-center ${className}`}>
    <Cookie className="h-5 w-5 text-[#a04100]" />
  </div>
);

// 1. High-Impact Image Slider Data
const CAROUSEL_SLIDES = [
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
// 2. Specialized Menus for other shops so they look just as stunning
const GENERIC_SHOPS_DATA: Record<
  string,
  {
    brandName: string;
    heroImage: string;
    themeColor: string;
    accentBg: string;
    sections: {
      title: string;
      label: string;
      items: { name: string; price: string; description: string; image: string }[];
    }[];
  }
> = {
  "icecream&shakes": {
    brandName: "Milky Waves",
    heroImage: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=1200",
    themeColor: "#D35269",
    accentBg: "bg-[#D35269]",
    sections: [
      {
        title: "Signature Shakes",
        label: "Thick & Rich",
        items: [
          {
            name: "Strawberry Gelato Shake",
            price: "₹120",
            description: "Creamy vanilla gelato base infused with real fresh strawberry puree",
            image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=600"
          },
          {
            name: "Belgian Dark Chocolate Thick Shake",
            price: "₹140",
            description: "Double-blend of 70% dark Belgian cocoa and chocolate ice cream",
            image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600"
          }
        ]
      },
      {
        title: "Gourmet Bubble Waffles",
        label: "Hot & Crispy",
        items: [
          {
            name: "Nutella Bubble Waffle",
            price: "₹160",
            description: "Egg-rich warm bubble waffle drizzled with premium hazelnut spread",
            image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=600"
          }
        ]
      }
    ]
  },
  biryani: {
    brandName: "Royal Nizami",
    heroImage: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=1200",
    themeColor: "#1A5F3A",
    accentBg: "bg-[#1A5F3A]",
    sections: [
      {
        title: "Darbar Specialties",
        label: "Royal Classics",
        items: [
          {
            name: "Royal Mutton Dum Biryani",
            price: "₹280",
            description: "Tender mountain goat slow-cooked with basmati rice, rare spices, and saffron",
            image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600"
          },
          {
            name: "Saffron Chicken Biryani",
            price: "₹220",
            description: "Juicy marinated chicken dum-layered with aromatic Basmati and saffron",
            image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=600"
          }
        ]
      }
    ]
  },
  pizza_burger: {
    brandName: "Pizzas & Burgers",
    heroImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1200",
    themeColor: "#ea580c",
    accentBg: "bg-orange-600",
    sections: [
      {
        title: "Chicken Pizzas",
        label: "Freshly Baked",
        items: [
          { name: "Chicken Tandoori Pizza", price: "₹160", description: "Spiced tandoori chicken, mozzarella, bell peppers, onions", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken Peri Peri Pizza", price: "₹160", description: "Fiery peri peri chicken chunks, sliced jalapeños, onions", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken BBQ Pizza", price: "₹160", description: "Smoky BBQ chicken, sweet corn, cilantro, red onion", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken Mexican Pizza", price: "₹160", description: "Spiced chicken, tomatoes, peppers, sweet corn, jalapeños", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken Schezwan Pizza", price: "₹160", description: "Zesty Schezwan chicken, spring onions, capsicum, extra cheese", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken Special Pizza", price: "₹180", description: "Chef's special loaded chicken toppings with signature cheese blend", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=300" }
        ]
      },
      {
        title: "Veg Pizzas",
        label: "Veg Delights",
        items: [
          { name: "Veg Paneer Pizza", price: "₹150", description: "Fresh paneer cubes, capsicum, onion, green chillies", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Tandoori Pizza", price: "₹150", description: "Aromatic tandoori paneer, onions, golden corn, capsicum", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Peri Peri Pizza", price: "₹150", description: "Spiced veggies with fiery peri peri sauce drizzle", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Schezwan Pizza", price: "₹150", description: "Spicy schezwan base, loaded onions, sweet corn, capsicum", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Mexican Pizza", price: "₹150", description: "Loaded black olives, jalapeños, sweet corn, juicy tomatoes", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Special Pizza", price: "₹170", description: "Ultimate double cheese loaded vegetarian masterpiece", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=300" }
        ]
      },
      {
        title: "Burgers",
        label: "Gourmet Buns",
        items: [
          { name: "Chicken Schezwan Burger", price: "₹99", description: "Crispy chicken patty with spicy schezwan sauce and fresh lettuce", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken Tandoori Burger", price: "₹99", description: "Grilled tandoori chicken patty, mint mayo, sliced onion", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken Peri Peri Burger", price: "₹99", description: "Zesty peri-peri seasoned chicken patty, creamy mayo, lettuce", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken Cheese Burger", price: "₹119", description: "Double cheese slice, crispy chicken patty, tomatoes, gherkins", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken Special Burger", price: "₹129", description: "Chef's jumbo stacked chicken burger with premium toppings", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Tandoori Burger", price: "₹79", description: "Crispy veg patty, traditional tandoori sauce, onions, tomatoes", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Peri Peri Burger", price: "₹79", description: "Spiced veggie patty, peri peri mayonnaise, crisp lettuce", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Schezwan Burger", price: "₹79", description: "Crispy fried veggie patty drenched in hot schezwan sauce", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Cheese Burger", price: "₹99", description: "Classic cheese-topped crispy veg patty with cream sauce", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Special Burger", price: "₹109", description: "Double decker veg burger with caramelized onions and gourmet sauce", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300" }
        ]
      },
      {
        title: "Sandwiches",
        label: "Toasted & Grilled",
        items: [
          { name: "Chicken Tandoori Sandwich", price: "₹109", description: "Grilled bread with diced tandoori chicken, onion, capsicum", image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken Peri Peri Sandwich", price: "₹109", description: "Spicy peri peri chicken filling between perfectly buttered grilled bread", image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken Cheese Sandwich", price: "₹109", description: "Warm pulled chicken layered with melted cheddar and mozzarella", image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken Schezwan Sandwich", price: "₹119", description: "Crisp sandwich stuffed with fiery Schezwan-infused chicken", image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken Special Sandwich", price: "₹129", description: "Club sandwich style loaded chicken with fried egg option", image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Tandoori Sandwich", price: "₹99", description: "Spiced potato and paneer tandoori mix, onions, grilled to crispness", image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Peri Peri Sandwich", price: "₹99", description: "Grilled sandwich with zesty peri-peri seasoned fresh farm vegetables", image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Paneer Sandwich", price: "₹99", description: "Crumbled paneer bhurji stuffed between perfectly grilled gold slices", image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Schezwan Sandwich", price: "₹99", description: "Toasted slices containing schezwan veggies and cheese", image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Cheese Sandwich", price: "₹119", description: "Double-decked grilled sandwich oozing with cheese", image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Special Sandwich", price: "₹129", description: "Premium club style sandwich with loaded vegetables and cheese", image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&q=80&w=300" }
        ]
      },
      {
        title: "Pastas",
        label: "Rich & Creamy",
        items: [
          { name: "Chicken White Pasta", price: "₹160", description: "Tender chicken cooked in rich parmesan white cream sauce", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken Red Pasta", price: "₹160", description: "Spicy arrabbiata tomato sauce cooked chicken penne pasta", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken Green Pasta", price: "₹160", description: "Savory basil-pesto infused cream chicken pasta", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken White Cheese Pasta", price: "₹170", description: "Chicken penne drowned in melted mozzarella and creamy alfredo", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken Red Cheese Pasta", price: "₹170", description: "Baked cheesy tomato-basil penne with spicy chicken cubes", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=300" },
          { name: "Chicken Green Cheese Pasta", price: "₹170", description: "Pesto sauce pasta with baked chicken and double cheesy cover", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg White Pasta", price: "₹140", description: "Broccoli, sweet corn, peppers in velvety white cheese sauce", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Green Pasta", price: "₹140", description: "Broccoli and sweet corn in aromatic herb-pesto cream", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Red Pasta", price: "₹140", description: "Spicy tangy tomato sauce penne with olives and capsicum", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg White Cheese Pasta", price: "₹150", description: "Rich creamy baked vegetable penne loaded with cheese", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Green Cheese Pasta", price: "₹150", description: "Creamy baked pesto vegetable penne with double cheesy crust", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Red Cheese Pasta", price: "₹150", description: "Tangy red penne baked with loaded fresh farm veggies and cheddar", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=300" }
        ]
      },
      {
        title: "Sides & French Fries",
        label: "Quick Nibbles",
        items: [
          { name: "Chicken Nuggets (8 Pcs)", price: "₹140", description: "Crispy golden fried breaded tender chicken nuggets", image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=300" },
          { name: "Veg Nuggets (8 Pcs)", price: "₹120", description: "Bite-sized delicious crispy fried vegetable loaded bites", image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=300" },
          { name: "French Fries (Plain) - Small", price: "₹80", description: "Crisp salted golden classic cut potato fries", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=300" },
          { name: "French Fries (Peri Peri) - Small", price: "₹90", description: "Crisp potato fries dusted with signature fiery peri peri dust", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=300" },
          { name: "French Fries (Plain) - Medium", price: "₹100", description: "Shareable portion of golden classic cut potato fries", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=300" },
          { name: "French Fries (Peri Peri) - Medium", price: "₹110", description: "Shareable portion of golden crispy peri peri flavored fries", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=300" },
          { name: "French Fries (Plain) - Large", price: "₹130", description: "Jumbo container of classic golden hot crisp salted fries", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=300" },
          { name: "French Fries (Peri Peri) - Large", price: "₹140", description: "Jumbo container of crispy french fries dusted in hot peri peri spices", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=300" }
        ]
      },
      {
        title: "Special Combos",
        label: "Best Value",
        items: [
          { name: "Super Pizza Combo", price: "₹220", description: "A hot single-serving Pizza + Crispy French Fries + Chilled Soft Drink", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=300" }
        ]
      }
    ]
  }
};

// 3. High-Impact Image Slider Data for Ice Cream & Shakes
const SHAKES_CAROUSEL_SLIDES = [
  {
    image: scoopsImg,
    badge: "Premium",
    title: "Ice Cream Scoops",
  },
  {
    image: milkshakeImg,
    badge: "Best Seller",
    title: "Milk Shakes",
  },
  {
    image: waffleImg,
    badge: "Fresh",
    title: "Belgian Waffles",
  },
];

// Ice Cream Categories
const ICE_CREAM_CLASSIC = [
  { name: "Vanilla", image: "https://images.unsplash.com/photo-1570145820259-b5b80c5c8bd6?auto=format&fit=crop&q=80&w=200" },
  { name: "Strawberry", image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=200" },
  { name: "Butterscotch", image: "https://images.unsplash.com/photo-1507750549-96cc4a0f9934?auto=format&fit=crop&q=80&w=200" },
  { name: "Pista", image: "https://images.unsplash.com/photo-1505324266439-d48253108de6?auto=format&fit=crop&q=80&w=200" },
  { name: "Chocolate", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=200" },
  { name: "Orange", image: "https://images.unsplash.com/photo-1610970881699-44a5587caaec?auto=format&fit=crop&q=80&w=200" },
  { name: "Mango", image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&q=80&w=200" },
  { name: "Kesar Pista Badam", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=200" },
  { name: "Black Currant", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=200" },
  { name: "Cookie Cream", image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=200" }
];

const ICE_CREAM_PREMIUM = [
  { name: "Chikoo", image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&q=80&w=200" },
  { name: "Sitaphal", image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&q=80&w=200" },
  { name: "Tender Coconut", image: "https://images.unsplash.com/photo-1558961309-dbdf03b33391?auto=format&fit=crop&q=80&w=200" },
  { name: "Blueberry", image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&q=80&w=200" },
  { name: "Red Velvet", image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=200" },
  { name: "Kulfi", image: "https://images.unsplash.com/photo-1505324266439-d48253108de6?auto=format&fit=crop&q=80&w=200" },
  { name: "Almond", image: "https://images.unsplash.com/photo-1507750549-96cc4a0f9934?auto=format&fit=crop&q=80&w=200" },
  { name: "American Nuts", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=200" },
  { name: "Swiss Cake", image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=200" },
  { name: "Spanish Delight", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=200" },
  { name: "Fig & Honey", image: "https://images.unsplash.com/photo-1507750549-96cc4a0f9934?auto=format&fit=crop&q=80&w=200" },
  { name: "Choco Chips", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=200" },
  { name: "Bon Bon", image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=200" },
  { name: "Dark Chocolate", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=200" },
  { name: "Kiwi", image: "https://images.unsplash.com/photo-1610970881699-44a5587caaec?auto=format&fit=crop&q=80&w=200" },
  { name: "Coffee", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=200" },
  { name: "Biscoff", image: "https://images.unsplash.com/photo-1507750549-96cc4a0f9934?auto=format&fit=crop&q=80&w=200" }
];

const ICE_CREAM_TOPPINGS = ["Chocochips", "Sprinkles", "Choco Syrup", "Almond", "Cashew", "Caramel"];

// Shakes Categories
const CLASSIC_MILKSHAKES = [
  { name: "Vanilla", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=200" },
  { name: "Strawberry", image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&q=80&w=200" },
  { name: "Butterscotch", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=200" },
  { name: "Chocolate", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=200" },
  { name: "Oreo", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=200" },
  { name: "KitKat", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=200" },
  { name: "Mango", image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&q=80&w=200" },
  { name: "Blueberry", image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&q=80&w=200" },
  { name: "Pista", image: "https://images.unsplash.com/photo-1505324266439-d48253108de6?auto=format&fit=crop&q=80&w=200" },
  { name: "Cookie Cream", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=200" },
  { name: "Litchi", image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&q=80&w=200" },
  { name: "Banana", image: "https://images.unsplash.com/photo-1566393028639-d108a42c46a7?auto=format&fit=crop&q=80&w=200" },
  { name: "Pineapple", image: "https://images.unsplash.com/photo-1610970881699-44a5587caaec?auto=format&fit=crop&q=80&w=200" }
];

const PREMIUM_FRUIT_SHAKES = [
  { name: "Butterscotch", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=200" },
  { name: "Mango", image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&q=80&w=200" },
  { name: "Blueberry", image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&q=80&w=200" },
  { name: "Strawberry", image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&q=80&w=200" },
  { name: "Chikoo", image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&q=80&w=200" },
  { name: "Blackcurrant", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=200" },
  { name: "Sitaphal", image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&q=80&w=200" },
  { name: "Coconut", image: "https://images.unsplash.com/photo-1558961309-dbdf03b33391?auto=format&fit=crop&q=80&w=200" },
  { name: "Kiwi", image: "https://images.unsplash.com/photo-1610970881699-44a5587caaec?auto=format&fit=crop&q=80&w=200" }
];

const SPECIAL_CHOCO_SHAKES = [
  { name: "Chocolate", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=200" },
  { name: "Choco Chips", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=200" },
  { name: "Cookie Cream", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=200" },
  { name: "Almond", image: "https://images.unsplash.com/photo-1507750549-96cc4a0f9934?auto=format&fit=crop&q=80&w=200" },
  { name: "Kulfi", image: "https://images.unsplash.com/photo-1505324266439-d48253108de6?auto=format&fit=crop&q=80&w=200" },
  { name: "American Nuts", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=200" },
  { name: "Brownie", image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=200" },
  { name: "Red Velvet", image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=200" },
  { name: "Spanish Delight", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=200" },
  { name: "Swiss Cake", image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=200" },
  { name: "Fig & Honey", image: "https://images.unsplash.com/photo-1507750549-96cc4a0f9934?auto=format&fit=crop&q=80&w=200" },
  { name: "Fruity Bonanza", image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&q=80&w=200" }
];

const SIGNATURE_PREMIUM_SHAKES = [
  { name: "Belgium Dark Chocolate", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=200" },
  { name: "Coffee", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=200" },
  { name: "Biscoff", image: "https://images.unsplash.com/photo-1507750549-96cc4a0f9934?auto=format&fit=crop&q=80&w=200" }
];

// Brownies Categories
const BROWNIE_DESSERTS = [
  { name: "Chocolate Brownie", price: 100, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=200" },
  { name: "Chocolate Brownie with Ice Cream", price: 150, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=200" },
  { name: "Sizzling Brownie", price: 180, image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=200" }
];

const BROWNIE_SHAKES = [
  { name: "Nutella Brownie Shake", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=200" },
  { name: "Chocolate Brownie Shake", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=200" },
  { name: "Choco Chips Brownie Shake", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=200" },
  { name: "Oreo Brownie Shake", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=200" }
];

// Waffles Categories
const CLASSIC_WAFFLES_DATA = [
  { name: "White Chocolate", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=200" },
  { name: "Milk Chocolate", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=200" },
  { name: "Dark Chocolate", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=200" },
  { name: "Strawberry", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=200" }
];

const CHOCO_LUST_WAFFLES_DATA = [
  { name: "Hazelnut Spread", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=200" },
  { name: "Milk Overload", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=200" },
  { name: "Dark Overload", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=200" },
  { name: "White Overload", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=200" }
];

// Mojitos Categories
const MINT_REFRESHERS_DATA = [
  { name: "Blue Mint", price: 99, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=200" },
  { name: "Green Mint", price: 99, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=200" },
  { name: "Green Lime", price: 99, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=200" }
];

const FRUIT_INFUSIONS_DATA = [
  { name: "Lychee", price: 99, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=200" },
  { name: "Strawberry", price: 99, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=200" },
  { name: "Blueberry", price: 120, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=200" }
];

const BIRYANI_CAROUSEL_SLIDES = [
  {
    image: biryaniImg,
    title: "Chicken Biryani",
    subtitle: "Slow cooked with aromatic spices.",
    badge: "Best Seller",
  },
  {
    image: biryaniImg,
    title: "Chicken Fry Biryani",
    subtitle: "Loaded with rich flavours.",
    badge: "Popular",
  },
  {
    image: biryaniImg,
    title: "Special Dum Biryani",
    subtitle: "Authentic Hyderabadi taste.",
    badge: "Chef's Choice",
  },
];
const CHICKEN_SPECIALTIES_ITEMS = [
  {
    name: "Chicken Dum (Full)",
    price: 200,
    description: "Classic slow-cooked Hyderabadi basmati rice layered with tender marinated chicken, saffron, and rich masalas.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLuyY_7qS62yMTPXJAhpaiYs7x-mywyoo_5GLSNmTW2YbDA7Yf7y4bHz9i-AmZVvIdpvp36mqKNic2HdXOg0hN_dG4p2j81IjbS5y7nJg_x67XvRuIAMHxeYRAxitPasmzwaaGaA9mCtTrD911N-JIiih06qo0UtozM2_WeZMnc3xUeHosORExcdE6mBeUKJAAztBtgVQXeAKIsw_GO1nAm_k6o9hsdj8_JF0Hv-aSTo0pg7BeXSB6X5usel"
  },
  {
    name: "Chicken Dum (Half)",
    price: 120,
    description: "Perfect single-serving portion of our legendary Hyderabadi chicken dum biryani.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLuyY_7qS62yMTPXJAhpaiYs7x-mywyoo_5GLSNmTW2YbDA7Yf7y4bHz9i-AmZVvIdpvp36mqKNic2HdXOg0hN_dG4p2j81IjbS5y7nJg_x67XvRuIAMHxeYRAxitPasmzwaaGaA9mCtTrD911N-JIiih06qo0UtozM2_WeZMnc3xUeHosORExcdE6mBeUKJAAztBtgVQXeAKIsw_GO1nAm_k6o9hsd;8_JF0Hv-aSTo0pg7BeXSB6X5usel"
  },
  {
    name: "Special Chicken Biryani",
    price: 250,
    description: "Layered aromatic basmati rice served topped with rich, boneless chicken gravy chunks.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLuyY_7qS62yMTPXJAhpaiYs7x-mywyoo_5GLSNmTW2YbDA7Yf7y4bHz9i-AmZVvIdpvp36mqKNic2HdXOg0hN_dG4p2j81IjbS5y7nJg_x67XvRuIAMHxeYRAxitPasmzwaaGaA9mCtTrD911N-JIiih06qo0UtozM2_WeZMnc3xUeHosORExcdE6mBeUKJAAztBtgVQXeAKIsw_GO1nAm_k6o9hsdj8_JF0Hv-aSTo0pg7BeXSB6X5usel"
  },
  {
    name: "Chicken Tikka Biryani",
    price: 230,
    description: "Juicy chicken tikka chunks baked in a clay oven and layered with aromatic spiced biryani rice.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLuyY_7qS62yMTPXJAhpaiYs7x-mywyoo_5GLSNmTW2YbDA7Yf7y4bHz9i-AmZVvIdpvp36mqKNic2HdXOg0hN_dG4p2j81IjbS5y7nJg_x67XvRuIAMHxeYRAxitPasmzwaaGaA9mCtTrD911N-JIiih06qo0UtozM2_WeZMnc3xUeHosORExcdE6mBeUKJAAztBtgVQXeAKIsw_GO1nAm_k6o9hsdj8_JF0Hv-aSTo0pg7BeXSB6X5usel"
  },
  {
    name: "Chicken Fry Piece Biryani",
    price: 220,
    description: "Fragrant biryani rice topped with crispy deep-fried spiced chicken joints.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLuyY_7qS62yMTPXJAhpaiYs7x-mywyoo_5GLSNmTW2YbDA7Yf7y4bHz9i-AmZVvIdpvp36mqKNic2HdXOg0hN_dG4p2j81IjbS5y7nJg_x67XvRuIAMHxeYRAxitPasmzwaaGaA9mCtTrD911N-JIiih06qo0UtozM2_WeZMnc3xUeHosORExcdE6mBeUKJAAztBtgVQXeAKIsw_GO1nAm_k6o9hsdj8_JF0Hv-aSTo0pg7BeXSB6X5usel"
  }
];

const OTHER_BIRYANI_ITEMS = [
  {
    name: "Mutton Biryani (Full)",
    price: 350,
    description: "Premium mountain goat mutton chunks slow-cooked with long-grain basmati and secret royal spices.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLt7RF1AUzG0IArz237NhutLisDbL1_edC9XVyVwQm5A2D8nRDKvpyY2lgIbgWkQZ3RVOsQmt6BmFPYDxrGJS96cOpIxecs07yB5LxKLNZ2dLhQrP3Jf3xx6qqog39ByJkivmp7ZUAFc1icyi56jE4ZViEYjuy7UsNshZkR3kd-xij3f8acuPdeTPqGTMYC1-yBCjeGDeFiUi8Zozx7l2-BWQnKDXjNF2hzzyG7N6tTWUaw0lNYk_-zKELuY"
  },
  {
    name: "Mutton Biryani (Half)",
    price: 200,
    description: "Perfect half-portion of our rich and savory slow-cooked royal mutton biryani.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLt7RF1AUzG0IArz237NhutLisDbL1_edC9XVyVwQm5A2D8nRDKvpyY2lgIbgWkQZ3RVOsQmt6BmFPYDxrGJS96cOpIxecs07yB5LxKLNZ2dLhQrP3Jf3xx6qqog39ByJkivmp7ZUAFc1icyi56jE4ZViEYjuy7UsNshZkR3kd-xij3f8acuPdeTPqGTMYC1-yBCjeGDeFiUi8Zozx7l2-BWQnKDXjNF2hzzyG7N6tTWUaw0lNYk_-zKELuY"
  },
  {
    name: "Veg Dum Biryani",
    price: 160,
    description: "Melange of fresh garden vegetables slow-cooked in thick yogurt gravy, layered with frothed basmati.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLt7RF1AUzG0IArz237NhutLisDbL1_edC9XVyVwQm5A2D8nRDKvpyY2lgIbgWkQZ3RVOsQmt6BmFPYDxrGJS96cOpIxecs07yB5LxKLNZ2dLhQrP3Jf3xx6qqog39ByJkivmp7ZUAFc1icyi56jE4ZViEYjuy7UsNshZkR3kd-xij3f8acuPdeTPqGTMYC1-yBCjeGDeFiUi8Zozx7l2-BWQnKDXjNF2hzzyG7N6tTWUaw0lNYk_-zKELuY"
  },
  {
    name: "Paneer Tikka Biryani",
    price: 190,
    description: "Fresh cottage cheese blocks marinated in red tikka spices, char-grilled and dum-layered with spiced basmati.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLt7RF1AUzG0IArz237NhutLisDbL1_edC9XVyVwQm5A2D8nRDKvpyY2lgIbgWkQZ3RVOsQmt6BmFPYDxrGJS96cOpIxecs07yB5LxKLNZ2dLhQrP3Jf3xx6qqog39ByJkivmp7ZUAFc1icyi56jE4ZViEYjuy7UsNshZkR3kd-xij3f8acuPdeTPqGTMYC1-yBCjeGDeFiUi8Zozx7l2-BWQnKDXjNF2hzzyG7N6tTWUaw0lNYk_-zKELuY"
  }
];

const CHINESE_RICE_ITEMS = [
  {
    name: "Veg Fried Rice",
    price: 120,
    description: "Perfectly wok-tossed long-grain rice with crispy chopped carrots, beans, and capsicum.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvU14SI-2sprSFpbCYmeLUUOhiOwwUVx8U7Fm7Q_UZgu-gHd63OdxG0_sQkmm3wRxEhGPfADbuLU8bPmvNzizHvdk9RBK3XkLyVi4epE6_otWGVo1_f_axruL97uV9lcIY5mRlmQt-hT6_vD1aF8p7oHL1RCGyXCi-ZRUN9oWSRHPfz6FNUC_vV_LODk7Sgr3zUS230nTqlJaHOkQc_nzfX_NG_nxw9NmpBRwhNjU5A5BU_kqOTZVcoVgq6"
  },
  {
    name: "Egg Fried Rice",
    price: 130,
    description: "Savoury fried rice tossed with scrambled farm-fresh eggs, spring onions, and garlic.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvU14SI-2sprSFpbCYmeLUUOhiOwwUVx8U7Fm7Q_UZgu-gHd63OdxG0_sQkmm3wRxEhGPfADbuLU8bPmvNzizHvdk9RBK3XkLyVi4epE6_otWGVo1_f_axruL97uV9lcIY5mRlmQt-hT6_vD1aF8p7oHL1RCGyXCi-ZRUN9oWSRHPfz6FNUC_vV_LODk7Sgr3zUS230nTqlJaHOkQc_nzfX_NG_nxw9NmpBRwhNjU5A5BU_kqOTZVcoVgq6"
  },
  {
    name: "Chicken Fried Rice",
    price: 150,
    description: "Wok-fried rice with shredded spiced chicken tenders, scrambled egg, and soy drizzle.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvU14SI-2sprSFpbCYmeLUUOhiOwwUVx8U7Fm7Q_UZgu-gHd63OdxG0_sQkmm3wRxEhGPfADbuLU8bPmvNzizHvdk9RBK3XkLyVi4epE6_otWGVo1_f_axruL97uV9lcIY5mRlmQt-hT6_vD1aF8p7oHL1RCGyXCi-ZRUN9oWSRHPfz6FNUC_vV_LODk7Sgr3zUS230nTqlJaHOkQc_nzfX_NG_nxw9NmpBRwhNjU5A5BU_kqOTZVcoVgq6"
  }
];

const CHINESE_STARTER_ITEMS = [
  {
    name: "Chicken 65",
    price: 180,
    description: "Fiery, deep-fried chicken bites seasoned with red chilies, fresh curry leaves, and yogurt.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvU14SI-2sprSFpbCYmeLUUOhiOwwUVx8U7Fm7Q_UZgu-gHd63OdxG0_sQkmm3wRxEhGPfADbuLU8bPmvNzizHvdk9RBK3XkLyVi4epE6_otWGVo1_f_axruL97uV9lcIY5mRlmQt-hT6_vD1aF8p7oHL1RCGyXCi-ZRUN9oWSRHPfz6FNUC_vV_LODk7Sgr3zUS230nTqlJaHOkQc_nzfX_NG_nxw9NmpBRwhNjU5A5BU_kqOTZVcoVgq6"
  },
  {
    name: "Veg Manchurian",
    price: 140,
    description: "Fried vegetable balls tossed in rich sweet, sour, and mildly spiced soy-garlic gravy.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvU14SI-2sprSFpbCYmeLUUOhiOwwUVx8U7Fm7Q_UZgu-gHd63OdxG0_sQkmm3wRxEhGPfADbuLU8bPmvNzizHvdk9RBK3XkLyVi4epE6_otWGVo1_f_axruL97uV9lcIY5mRlmQt-hT6_vD1aF8p7oHL1RCGyXCi-ZRUN9oWSRHPfz6FNUC_vV_LODk7Sgr3zUS230nTqlJaHOkQc_nzfX_NG_nxw9NmpBRwhNjU5A5BU_kqOTZVcoVgq6"
  },
  {
    name: "Chilli Chicken",
    price: 190,
    description: "Stir-fried crispy chicken chunks tossed with diced bell peppers, onion, and dark chili paste.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvU14SI-2sprSFpbCYmeLUUOhiOwwUVx8U7Fm7Q_UZgu-gHd63OdxG0_sQkmm3wRxEhGPfADbuLU8bPmvNzizHvdk9RBK3XkLyVi4epE6_otWGVo1_f_axruL97uV9lcIY5mRlmQt-hT6_vD1aF8p7oHL1RCGyXCi-ZRUN9oWSRHPfz6FNUC_vV_LODk7Sgr3zUS230nTqlJaHOkQc_nzfX_NG_nxw9NmpBRwhNjU5A5BU_kqOTZVcoVgq6"
  }
];

export default function ShopView({
  shop,
  onBackToStreet
}: ShopViewProps) {
  const isCafe = shop.id === "cafe";
  const isShakes = shop.id === "icecream&shakes";

  // 1. Cafe Carousel State
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    if (!isCafe) return;
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isCafe]);

  // 2. Cafe Active Category State
  const [activeCategory, setActiveCategory] = useState("tea-items");

  const handleScrollToSection = (id: string) => {
    setActiveCategory(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // 3. Shakes Carousel State
  const [shakesCarouselIdx, setShakesCarouselIdx] = useState(0);

  useEffect(() => {
    if (!isShakes) return;
    const interval = setInterval(() => {
      setShakesCarouselIdx((prev) => (prev + 1) % SHAKES_CAROUSEL_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isShakes]);

  // 4. Shakes Active Category State
  const [activeShakesCategory, setActiveShakesCategory] = useState("shakes-ice-cream");

  const handleScrollToShakesSection = (id: string) => {
    setActiveShakesCategory(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const isBiryani = shop.id === "biryani";

  // 5. Biryani Carousel State
  const [biryaniCarouselIdx, setBiryaniCarouselIdx] = useState(0);

  useEffect(() => {
    if (!isBiryani) return;
    const interval = setInterval(() => {
      setBiryaniCarouselIdx((prev) => (prev + 1) % BIRYANI_CAROUSEL_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isBiryani]);

  // 6. Biryani Active Category State
  const [activeBiryaniCategory, setActiveBiryaniCategory] = useState("chicken-specialties");

  const handleScrollToBiryaniSection = (id: string) => {
    setActiveBiryaniCategory(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const isPizzaBurger = shop.id === "pizza_burger";

  // 7. Pizza & Burger Carousel State
  const [pizzaBurgerCarouselIdx, setPizzaBurgerCarouselIdx] = useState(0);

  const PIZZA_BURGER_CAROUSEL_SLIDES = [
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzpT4BUQ5IAH1YeQ_4M0MCcQbEQbBvfgJ6viTcxpI1RddAErtDqjPpjRezCcBpuEGUUop4n_dnw70oXztNBl8SVtFPrq7rTIAd6QybYlEEC-ylvExkyD7wcXG9rFGt_NzwrQncXccTbYpuzjJFvNdCkA2gj9UhA6AE6uSaBqcVP0rPfmbYVcOFkzjsyzYg-E4L_vwfI5kN9fx8rawUIsMpC_HAkXjg1s2s_sBVZyokiqHrEfY3cby2ew",
      title: "Double Pepperoni Bliss",
      badge: "Signature Series",
      subtitle: "Gourmet artisanal pizza topped with loaded premium pepperoni and dynamic cheeses."
    },
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDCBFffLYb1_VQxSgEhn7pupgfHhDIUtJ9jMuWG65vMwZzwE1p9Y70Wz_ImxEcux9RXsrenl5hpZhKho4_JQJxkZIioXFT3DLEqhQQr6UHVAn2yoBfwZxfsUIr8sWC8O6o_vEt9mUIvudxG_nl95tmtNC3OkxLO57VlwCtoKst6I4u7lIn6PKALGXjiC9cEKtdCkVRtIYCfqKCpL8imvq_t9qs_aWW1HivbQ-PNwZL9Mp8B1VnBRZscg",
      title: "Ultimate Angus Burger",
      badge: "Chef's Choice",
      subtitle: "Flame-grilled thick juicy Angus beef patty with cheddar and fresh brioche."
    },
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCvPpvptDUsVYeBGrC-JHAWC-XWd8krjClamnEJeaOt8ho2TMHisvcKIQvuQpBUdoiZDIuBrsJh9IOwk2FE2YNxIhPQLvUMy2Sa0TBB3v4P7lyaNBJQQBvgpIzAPXlvJK5oOdoxoYVEioBrQYaZQmM5j68yBEs1OOORIb6JLYL4ws5TcGzcgvQAuLMKVXRueEGBYQl1b0_ExDhaYOdcYuAL2Rpu0RJdAZLmsf2IjX-TpeHvq686njkyQQ",
      title: "Alfredo Chicken Penne",
      badge: "Italian Classics",
      subtitle: "Creamy classic Alfredo sauce tossed with tender chicken pieces and mushrooms."
    }
  ];

  useEffect(() => {
    if (!isPizzaBurger) return;
    const interval = setInterval(() => {
      setPizzaBurgerCarouselIdx((prev) => (prev + 1) % PIZZA_BURGER_CAROUSEL_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPizzaBurger]);

  // 8. Pizza & Burger Search & Category State
  const [activePizzaBurgerCategory, setActivePizzaBurgerCategory] = useState("pizzas");
  const [pizzaBurgerSearchQuery, setPizzaBurgerSearchQuery] = useState("");
  const [isPizzaBurgerSearchOpen, setIsPizzaBurgerSearchOpen] = useState(false);

  const handleScrollToPizzaBurgerSection = (id: string) => {
    setActivePizzaBurgerCategory(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // If Ice Cream & Shakes, show the highly custom immersive UI matching the HTML example perfectly
  if (isShakes) {
    return (
      <div id="shakes-view" className="min-h-screen bg-[#fbf9f9] text-[#1b1c1c] font-sans pb-16 selection:bg-[#ff6b00]/10 selection:text-[#a04100]">
        
        {/* TopAppBar: Pure clean layout. Arrow Back on left, title "Chill Shakes & Scoops" in middle. */}
        <header className="sticky top-0 left-0 w-full z-50 bg-[#fbf9f9]/90 backdrop-blur-xl border-b border-[#e3e2e2]/40 shadow-sm">
          <div className="flex items-center justify-between px-5 h-16 w-full max-w-xl mx-auto">
            <button
              onClick={onBackToStreet}
              className="active:scale-95 duration-150 ease-in-out hover:opacity-80 transition-all text-[#a04100] flex items-center justify-center p-1 rounded-full hover:bg-neutral-100"
              aria-label="Go Back"
            >
              <ChevronLeft className="h-6 w-6 stroke-[2.5]" />
            </button>
            <h1 className="font-headline text-2xl font-extrabold tracking-tight text-[#a04100] text-center flex-grow pr-8">
              Chill Shakes &amp; Scoops
            </h1>
          </div>
        </header>

        {/* Main Container */}
        <main className="max-w-xl mx-auto">
          
          {/* High-Impact Image Slider Carousel */}
          <section className="relative w-full overflow-hidden aspect-[4/3] md:aspect-[16/10] bg-[#e9e8e7]">
            <div 
              className="flex transition-transform duration-500 ease-out h-full"
              style={{ transform: `translateX(-${shakesCarouselIdx * 100}%)` }}
            >
              {SHAKES_CAROUSEL_SLIDES.map((slide, sIdx) => (
                <div key={sIdx} className="w-full h-full flex-shrink-0 relative group">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105 carousel-image" 
                    src={slide.image} 
                    alt={slide.title} 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex items-end p-5" />
                  <div className="absolute bottom-5 left-5 right-5 text-white z-10 space-y-1">
                    <span className="inline-block px-2.5 py-1 bg-[#ff6b00] text-white text-[10px] font-bold uppercase tracking-wider rounded-lg mb-1.5 shadow-sm">
                      {slide.badge}
                    </span>
                    <h2 className="font-headline text-xl md:text-2xl font-black tracking-tight leading-tight drop-shadow-sm">
                      {slide.title}
                    </h2>
                  </div>
                </div>
              ))}
            </div>

            {/* Slider Controls (Chevron Buttons overlay on bottom-right) */}
            <div className="absolute bottom-4 right-4 z-20 flex gap-2">
              <button 
                onClick={() => setShakesCarouselIdx((prev) => (prev - 1 + SHAKES_CAROUSEL_SLIDES.length) % SHAKES_CAROUSEL_SLIDES.length)}
                className="w-9 h-9 rounded-full bg-[#fbf9f9]/80 backdrop-blur-md flex items-center justify-center text-[#a04100] shadow-md border border-white/40 active:scale-90 transition-transform"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button 
                onClick={() => setShakesCarouselIdx((prev) => (prev + 1) % SHAKES_CAROUSEL_SLIDES.length)}
                className="w-9 h-9 rounded-full bg-[#fbf9f9]/80 backdrop-blur-md flex items-center justify-center text-[#a04100] shadow-md border border-white/40 active:scale-90 transition-transform"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Indicators */}
            <div className="absolute bottom-4 left-4 flex gap-2 z-10">
              {SHAKES_CAROUSEL_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setShakesCarouselIdx(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === shakesCarouselIdx ? "w-8 bg-[#ff6b00]" : "w-2 bg-white/50 hover:bg-white/80"
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </section>

          {/* Category Quick Filters (Sticky) */}
          <div className="sticky top-16 z-40 bg-[#fbf9f9]/90 backdrop-blur-md py-4 overflow-x-auto scrollbar-none border-b border-[#e3e2e2]/30 shadow-sm">
            <div className="flex gap-2.5 px-5">
              {[
                { id: "shakes-ice-cream", name: "Ice Cream" },
                { id: "shakes-milkshakes", name: "Milk Shakes" },
                { id: "shakes-brownies", name: "Brownies" },
                { id: "shakes-waffles", name: "Waffles" },
                { id: "shakes-mojitos", name: "Mojitos" }
              ].map((tab) => {
                const isActive = activeShakesCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleScrollToShakesSection(tab.id)}
                    className={`whitespace-nowrap px-4 py-2.5 rounded-xl font-headline text-xs font-extrabold tracking-wide transition-all duration-200 active:scale-95 relative ${
                      isActive
                        ? "text-[#ff6b00]"
                        : "text-[#5a4136]/80 hover:text-[#ff6b00]"
                    }`}
                  >
                    {tab.name}
                    {isActive && (
                      <motion.div 
                        layoutId="activeShakesTab"
                        className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#ff6b00]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sections Wrapper */}
          <div className="px-5 py-7 flex flex-col gap-10">

            {/* Section 1: Ice Cream Scoops */}
            <section id="shakes-ice-cream" className="scroll-mt-36 space-y-6">
              <div className="flex items-center justify-between border-b border-[#e3e2e2] pb-2">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-1 bg-[#ff6b00] rounded-full"></div>
                  <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Ice Cream Scoops</h3>
                </div>
              </div>
              
              {/* Classic Scoops Group */}
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-[#f5f3f3] px-4 py-2 rounded-xl">
                  <span className="font-headline font-bold text-xs text-[#8e7164]">Classic Scoops Selection</span>
                  <span className="font-headline font-extrabold text-xs text-[#ff6b00]">Regular ₹40 | Large ₹80</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ICE_CREAM_CLASSIC.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 group bg-white border border-neutral-100 p-2.5 rounded-2xl shadow-sm transition-all active:scale-[0.98]">
                      <div className="w-12 h-12 rounded-xl overflow-hidden shadow-inner flex-shrink-0 bg-neutral-100">
                        <img 
                          alt={item.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                          src={item.image}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-grow flex items-center justify-between min-w-0">
                        <span className="font-headline font-bold text-[#1b1c1c] text-sm group-hover:text-[#a04100] transition-colors truncate">{item.name}</span>
                        <div className="flex gap-2 flex-shrink-0 text-xs font-bold text-[#8e7164]">
                          <span className="bg-neutral-50 px-1.5 py-0.5 rounded">R: ₹40</span>
                          <span className="bg-orange-50/50 text-[#ff6b00] px-1.5 py-0.5 rounded">L: ₹80</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Premium Scoops Group */}
              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-center bg-[#f5f3f3] px-4 py-2 rounded-xl">
                  <span className="font-headline font-bold text-xs text-[#8e7164]">Premium Scoops Selection</span>
                  <span className="font-headline font-extrabold text-xs text-[#ff6b00]">Regular ₹50 | Large ₹100</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ICE_CREAM_PREMIUM.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 group bg-white border border-neutral-100 p-2.5 rounded-2xl shadow-sm transition-all active:scale-[0.98]">
                      <div className="w-12 h-12 rounded-xl overflow-hidden shadow-inner flex-shrink-0 bg-neutral-100">
                        <img 
                          alt={item.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                          src={item.image}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-grow flex items-center justify-between min-w-0">
                        <span className="font-headline font-bold text-[#1b1c1c] text-sm group-hover:text-[#a04100] transition-colors truncate">{item.name}</span>
                        <div className="flex gap-2 flex-shrink-0 text-xs font-bold text-[#8e7164]">
                          <span className="bg-neutral-50 px-1.5 py-0.5 rounded">R: ₹50</span>
                          <span className="bg-orange-50/50 text-[#ff6b00] px-1.5 py-0.5 rounded">L: ₹100</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Toppings Option */}
              <div className="bg-amber-50/30 border border-amber-200/50 rounded-2xl p-4 mt-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-headline font-bold text-xs text-amber-800 flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                    Extra Toppings
                  </span>
                  <span className="font-headline font-extrabold text-xs text-amber-600 bg-amber-100/50 px-2.5 py-0.5 rounded-full">+₹10 Each</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {ICE_CREAM_TOPPINGS.map((topping, idx) => (
                    <span key={idx} className="bg-white border border-amber-200/40 text-neutral-700 text-[11px] font-bold px-3 py-1.5 rounded-full shadow-xs">
                      + {topping}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 2: Milk Shakes */}
            <section id="shakes-milkshakes" className="scroll-mt-36 space-y-8">
              <div className="flex items-center justify-between border-b border-[#e3e2e2] pb-2">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-1 bg-[#ff6b00] rounded-full"></div>
                  <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Thick &amp; Rich Milk Shakes</h3>
                </div>
              </div>

              {/* Sub-Group 1: Classic Milk Shakes */}
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-stone-100 px-4 py-2.5 rounded-xl">
                  <span className="font-headline font-extrabold text-xs text-stone-800">Classic Milk Shakes</span>
                  <span className="font-headline font-extrabold text-xs text-[#ff6b00]">Shake ₹100 | Thick ₹150</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {CLASSIC_MILKSHAKES.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3.5 bg-white border border-neutral-100 p-2.5 rounded-2xl shadow-sm hover:shadow-md transition-all">
                      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-neutral-50">
                        <img className="w-full h-full object-cover" src={item.image} alt={item.name} referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <span className="font-headline font-bold text-xs text-[#1b1c1c] block truncate">{item.name}</span>
                        <div className="flex gap-2 mt-1 text-[10px] text-[#8e7164] font-extrabold">
                          <span className="bg-stone-50 px-1 py-0.5 rounded">Shake: ₹100</span>
                          <span className="bg-orange-50 text-[#ff6b00] px-1 py-0.5 rounded">Thick: ₹150</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sub-Group 2: Premium Fruit Shakes */}
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-rose-50/50 border border-rose-100/30 px-4 py-2.5 rounded-xl">
                  <span className="font-headline font-extrabold text-xs text-rose-800">Premium Fruit Shakes</span>
                  <span className="font-headline font-extrabold text-xs text-[#ff6b00]">Shake ₹170 | Thick ₹220</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {PREMIUM_FRUIT_SHAKES.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3.5 bg-white border border-neutral-100 p-2.5 rounded-2xl shadow-sm hover:shadow-md transition-all">
                      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-neutral-50">
                        <img className="w-full h-full object-cover" src={item.image} alt={item.name} referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <span className="font-headline font-bold text-xs text-[#1b1c1c] block truncate">{item.name}</span>
                        <div className="flex gap-2 mt-1 text-[10px] text-[#8e7164] font-extrabold">
                          <span className="bg-stone-50 px-1 py-0.5 rounded">Shake: ₹170</span>
                          <span className="bg-orange-50 text-[#ff6b00] px-1 py-0.5 rounded">Thick: ₹220</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sub-Group 3: Special Chocolate Shakes */}
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-amber-50/50 border border-amber-100/30 px-4 py-2.5 rounded-xl">
                  <span className="font-headline font-extrabold text-xs text-amber-800 font-bold">Specialty &amp; Choco Shakes</span>
                  <span className="font-headline font-extrabold text-xs text-[#ff6b00]">Shake ₹170 | Thick ₹220</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SPECIAL_CHOCO_SHAKES.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3.5 bg-white border border-neutral-100 p-2.5 rounded-2xl shadow-sm hover:shadow-md transition-all">
                      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-neutral-50">
                        <img className="w-full h-full object-cover" src={item.image} alt={item.name} referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <span className="font-headline font-bold text-xs text-[#1b1c1c] block truncate">{item.name}</span>
                        <div className="flex gap-2 mt-1 text-[10px] text-[#8e7164] font-extrabold">
                          <span className="bg-stone-50 px-1 py-0.5 rounded">Shake: ₹170</span>
                          <span className="bg-orange-50 text-[#ff6b00] px-1 py-0.5 rounded">Thick: ₹220</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sub-Group 4: Signature Premium Shakes */}
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-amber-100/20 border border-amber-100/50 px-4 py-2.5 rounded-xl">
                  <span className="font-headline font-extrabold text-xs text-amber-900 font-black">Signature Gourmet Shakes</span>
                  <span className="font-headline font-extrabold text-xs text-[#ff6b00]">Shake ₹200 | Thick ₹250</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SIGNATURE_PREMIUM_SHAKES.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3.5 bg-white border border-neutral-100 p-2.5 rounded-2xl shadow-sm hover:shadow-md transition-all">
                      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-neutral-50">
                        <img className="w-full h-full object-cover" src={item.image} alt={item.name} referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <span className="font-headline font-bold text-xs text-[#1b1c1c] block truncate">{item.name}</span>
                        <div className="flex gap-2 mt-1 text-[10px] text-[#8e7164] font-extrabold">
                          <span className="bg-stone-50 px-1 py-0.5 rounded">Shake: ₹200</span>
                          <span className="bg-orange-50 text-[#ff6b00] px-1 py-0.5 rounded">Thick: ₹250</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 3: Brownies */}
            <section id="shakes-brownies" className="scroll-mt-36 space-y-6">
              <div className="flex items-center justify-between border-b border-[#e3e2e2] pb-2">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-1 bg-[#ff6b00] rounded-full"></div>
                  <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Brownies &amp; Desserts</h3>
                </div>
              </div>

              {/* Brownie Desserts */}
              <div className="space-y-4">
                <span className="block font-headline text-xs font-bold text-[#8e7164] bg-[#f5f3f3] px-4 py-2 rounded-xl">Rich Fudge Brownies</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {BROWNIE_DESSERTS.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 bg-white border border-neutral-100 p-3 rounded-2xl shadow-sm hover:shadow-md transition-all">
                      <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-neutral-100">
                        <img className="w-full h-full object-cover" src={item.image} alt={item.name} referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <span className="font-headline font-extrabold text-[#1b1c1c] text-xs block">{item.name}</span>
                        <span className="font-headline font-extrabold text-[#a04100] text-sm block mt-1">₹{item.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Brownie Shakes */}
              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-center bg-stone-100 px-4 py-2 rounded-xl">
                  <span className="font-headline font-bold text-xs text-[#8e7164]">Brownie Shakes</span>
                  <span className="font-headline font-extrabold text-xs text-[#ff6b00]">Shake ₹200 | Thick ₹240</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {BROWNIE_SHAKES.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 bg-white border border-neutral-100 p-3 rounded-2xl shadow-sm hover:shadow-md transition-all">
                      <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-neutral-100">
                        <img className="w-full h-full object-cover" src={item.image} alt={item.name} referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <span className="font-headline font-extrabold text-[#1b1c1c] text-xs block truncate">{item.name}</span>
                        <div className="flex gap-2 mt-1.5 text-[10px] text-[#8e7164] font-extrabold">
                          <span className="bg-stone-50 px-1.5 py-0.5 rounded">Shake: ₹200</span>
                          <span className="bg-orange-50 text-[#ff6b00] px-1.5 py-0.5 rounded">Thick: ₹240</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 4: Belgian Waffles */}
            <section id="shakes-waffles" className="scroll-mt-36">
              <div className="bg-[#f5f3f3] rounded-3xl p-6 border border-neutral-200/40 shadow-sm">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 border-b border-[#e3e2e2] pb-4">
                  <div>
                    <h3 className="font-headline text-xl font-extrabold text-[#a04100] mb-1">Gourmet Belgian Waffles</h3>
                    <p className="text-xs text-[#5a4136]/80 font-medium">Warm, crispy bubble-layered waffles freshly toasted.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Classic Waffles */}
                  <div>
                    <div className="flex justify-between items-center mb-4 border-b border-neutral-200 pb-2">
                      <h4 className="font-headline font-bold text-sm text-[#1b1c1c]">Classic Selection</h4>
                      <span className="text-[10px] font-extrabold text-[#ff6b00]">Single ₹80 | Double ₹150</span>
                    </div>
                    <div className="space-y-3.5">
                      {CLASSIC_WAFFLES_DATA.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0 bg-white border border-neutral-100 shadow-xs">
                            <img className="w-full h-full object-cover" src={item.image} alt={item.name} />
                          </div>
                          <div className="flex-grow min-w-0">
                            <span className="font-headline font-bold text-[#1b1c1c] text-xs block truncate">{item.name}</span>
                            <div className="flex gap-2.5 mt-0.5 text-[9px] text-[#8e7164] font-bold">
                              <span>Single: ₹80</span>
                              <span className="text-[#ff6b00]">Double: ₹150</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Choco Lust Premium */}
                  <div>
                    <div className="flex justify-between items-center mb-4 border-b border-neutral-200 pb-2">
                      <h4 className="font-headline font-bold text-sm text-[#a04100]">Choco Lust (Premium)</h4>
                      <span className="text-[10px] font-extrabold text-[#ff6b00]">Single ₹100 | Double ₹180</span>
                    </div>
                    <div className="space-y-3.5">
                      {CHOCO_LUST_WAFFLES_DATA.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0 bg-white border border-neutral-100 shadow-xs">
                            <img className="w-full h-full object-cover" src={item.image} alt={item.name} />
                          </div>
                          <div className="flex-grow min-w-0">
                            <span className="font-headline font-bold text-[#1b1c1c] text-xs block truncate">{item.name}</span>
                            <div className="flex gap-2.5 mt-0.5 text-[9px] text-[#8e7164] font-bold">
                              <span>Single: ₹100</span>
                              <span className="text-[#ff6b00]">Double: ₹180</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 5: Mojitos */}
            <section id="shakes-mojitos" className="scroll-mt-36 space-y-6">
              <div className="flex items-center justify-between border-b border-[#e3e2e2] pb-2">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-1 bg-[#ff6b00] rounded-full"></div>
                  <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Sparkling Mojitos &amp; Refreshers</h3>
                </div>
              </div>

              {/* Mint Refreshers */}
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-[#f5f3f3] px-4 py-2 rounded-xl">
                  <span className="font-headline font-bold text-xs text-[#8e7164]">Mint Refreshers</span>
                  <span className="font-headline font-extrabold text-xs text-[#ff6b00]">₹99 Each</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {MINT_REFRESHERS_DATA.map((item, idx) => (
                    <div key={idx} className="bg-white rounded-3xl p-4 shadow-sm border border-neutral-200/40 flex items-center sm:flex-col sm:items-start gap-3.5 group hover:shadow-md transition-all active:scale-[0.98]">
                      <div className="w-12 h-12 sm:w-full sm:aspect-square rounded-2xl overflow-hidden flex-shrink-0 bg-neutral-100">
                        <img 
                          alt={item.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                          src={item.image}
                        />
                      </div>
                      <div className="flex-grow min-w-0 sm:w-full">
                        <h5 className="font-headline font-bold text-[#1b1c1c] text-sm truncate">{item.name}</h5>
                        <p className="text-[10px] text-[#8e7164] mt-0.5 font-medium">Mint Refresher</p>
                        <div className="font-headline font-extrabold text-[#a04100] text-sm mt-2">₹{item.price}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fruit Infusions */}
              <div className="space-y-4 pt-2">
                <span className="block font-headline font-bold text-xs text-[#8e7164] bg-[#f5f3f3] px-4 py-2 rounded-xl">Fruit Infusions</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {FRUIT_INFUSIONS_DATA.map((item, idx) => (
                    <div key={idx} className="bg-white rounded-3xl p-4 shadow-sm border border-neutral-200/40 flex items-center sm:flex-col sm:items-start gap-3.5 group hover:shadow-md transition-all active:scale-[0.98]">
                      <div className="w-12 h-12 sm:w-full sm:aspect-square rounded-2xl overflow-hidden flex-shrink-0 bg-neutral-100">
                        <img 
                          alt={item.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                          src={item.image}
                        />
                      </div>
                      <div className="flex-grow min-w-0 sm:w-full">
                        <h5 className="font-headline font-bold text-[#1b1c1c] text-sm truncate">{item.name}</h5>
                        <p className="text-[10px] text-[#8e7164] mt-0.5 font-medium">Fruit Infusion</p>
                        <div className="font-headline font-extrabold text-[#a04100] text-sm mt-2">₹{item.price}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

          </div>
        </main>
      </div>
    );
  }

  // If Pizza & Burger, show the high-fidelity custom designed menu matching the uploaded HTML layout perfectly
  if (isPizzaBurger) {
    const pizzaItems = [
      { name: "Chicken Tandoori Pizza", price: 160, description: "Spiced tandoori chicken, mozzarella, bell peppers, onions", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzpT4BUQ5IAH1YeQ_4M0MCcQbEQbBvfgJ6viTcxpI1RddAErtDqjPpjRezCcBpuEGUUop4n_dnw70oXztNBl8SVtFPrq7rTIAd6QybYlEEC-ylvExkyD7wcXG9rFGt_NzwrQncXccTbYpuzjJFvNdCkA2gj9UhA6AE6uSaBqcVP0rPfmbYVcOFkzjsyzYg-E4L_vwfI5kN9fx8rawUIsMpC_HAkXjg1s2s_sBVZyokiqHrEfY3cby2ew", isVeg: false },
      { name: "Chicken Peri Peri Pizza", price: 160, description: "Fiery peri peri chicken chunks, sliced jalapeños, onions", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzpT4BUQ5IAH1YeQ_4M0MCcQbEQbBvfgJ6viTcxpI1RddAErtDqjPpjRezCcBpuEGUUop4n_dnw70oXztNBl8SVtFPrq7rTIAd6QybYlEEC-ylvExkyD7wcXG9rFGt_NzwrQncXccTbYpuzjJFvNdCkA2gj9UhA6AE6uSaBqcVP0rPfmbYVcOFkzjsyzYg-E4L_vwfI5kN9fx8rawUIsMpC_HAkXjg1s2s_sBVZyokiqHrEfY3cby2ew", isVeg: false },
      { name: "Chicken BBQ Pizza", price: 160, description: "Smoky BBQ chicken, sweet corn, cilantro, red onion", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzpT4BUQ5IAH1YeQ_4M0MCcQbEQbBvfgJ6viTcxpI1RddAErtDqjPpjRezCcBpuEGUUop4n_dnw70oXztNBl8SVtFPrq7rTIAd6QybYlEEC-ylvExkyD7wcXG9rFGt_NzwrQncXccTbYpuzjJFvNdCkA2gj9UhA6AE6uSaBqcVP0rPfmbYVcOFkzjsyzYg-E4L_vwfI5kN9fx8rawUIsMpC_HAkXjg1s2s_sBVZyokiqHrEfY3cby2ew", isVeg: false },
      { name: "Chicken Mexican Pizza", price: 160, description: "Spiced chicken, tomatoes, peppers, sweet corn, jalapeños", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzpT4BUQ5IAH1YeQ_4M0MCcQbEQbBvfgJ6viTcxpI1RddAErtDqjPpjRezCcBpuEGUUop4n_dnw70oXztNBl8SVtFPrq7rTIAd6QybYlEEC-ylvExkyD7wcXG9rFGt_NzwrQncXccTbYpuzjJFvNdCkA2gj9UhA6AE6uSaBqcVP0rPfmbYVcOFkzjsyzYg-E4L_vwfI5kN9fx8rawUIsMpC_HAkXjg1s2s_sBVZyokiqHrEfY3cby2ew", isVeg: false },
      { name: "Veg Paneer Pizza", price: 150, description: "Fresh paneer cubes, capsicum, onion, green chillies", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzpT4BUQ5IAH1YeQ_4M0MCcQbEQbBvfgJ6viTcxpI1RddAErtDqjPpjRezCcBpuEGUUop4n_dnw70oXztNBl8SVtFPrq7rTIAd6QybYlEEC-ylvExkyD7wcXG9rFGt_NzwrQncXccTbYpuzjJFvNdCkA2gj9UhA6AE6uSaBqcVP0rPfmbYVcOFkzjsyzYg-E4L_vwfI5kN9fx8rawUIsMpC_HAkXjg1s2s_sBVZyokiqHrEfY3cby2ew", isVeg: true },
      { name: "Veg Tandoori Pizza", price: 150, description: "Aromatic tandoori paneer, onions, golden corn, capsicum", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzpT4BUQ5IAH1YeQ_4M0MCcQbEQbBvfgJ6viTcxpI1RddAErtDqjPpjRezCcBpuEGUUop4n_dnw70oXztNBl8SVtFPrq7rTIAd6QybYlEEC-ylvExkyD7wcXG9rFGt_NzwrQncXccTbYpuzjJFvNdCkA2gj9UhA6AE6uSaBqcVP0rPfmbYVcOFkzjsyzYg-E4L_vwfI5kN9fx8rawUIsMpC_HAkXjg1s2s_sBVZyokiqHrEfY3cby2ew", isVeg: true },
      { name: "Veg Peri Peri Pizza", price: 150, description: "Spiced veggies with fiery peri peri sauce drizzle", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzpT4BUQ5IAH1YeQ_4M0MCcQbEQbBvfgJ6viTcxpI1RddAErtDqjPpjRezCcBpuEGUUop4n_dnw70oXztNBl8SVtFPrq7rTIAd6QybYlEEC-ylvExkyD7wcXG9rFGt_NzwrQncXccTbYpuzjJFvNdCkA2gj9UhA6AE6uSaBqcVP0rPfmbYVcOFkzjsyzYg-E4L_vwfI5kN9fx8rawUIsMpC_HAkXjg1s2s_sBVZyokiqHrEfY3cby2ew", isVeg: true }
    ];

    const burgerItems = [
      { name: "Chicken Schezwan Burger", price: 99, description: "Spicy Schezwan chicken patty with fresh lettuce and mayo", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDCBFffLYb1_VQxSgEhn7pupgfHhDIUtJ9jMuWG65vMwZzwE1p9Y70Wz_ImxEcux9RXsrenl5hpZhKho4_JQJxkZIioXFT3DLEqhQQr6UHVAn2yoBfwZxfsUIr8sWC8O6o_vEt9mUIvudxG_nl95tmtNC3OkxLO57VlwCtoKst6I4u7lIn6PKALGXjiC9cEKtdCkVRtIYCfqKCpL8imvq_t9qs_aWW1HivbQ-PNwZL9Mp8B1VnBRZscg", isVeg: false },
      { name: "Chicken Tandoori Burger", price: 99, description: "Clay-oven style chicken patty with local spices and crisp onion rings", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDCBFffLYb1_VQxSgEhn7pupgfHhDIUtJ9jMuWG65vMwZzwE1p9Y70Wz_ImxEcux9RXsrenl5hpZhKho4_JQJxkZIioXFT3DLEqhQQr6UHVAn2yoBfwZxfsUIr8sWC8O6o_vEt9mUIvudxG_nl95tmtNC3OkxLO57VlwCtoKst6I4u7lIn6PKALGXjiC9cEKtdCkVRtIYCfqKCpL8imvq_t9qs_aWW1HivbQ-PNwZL9Mp8B1VnBRZscg", isVeg: false },
      { name: "Chicken Peri Peri Burger", price: 99, description: "Spicy peri peri chicken breast with rich signature dressing", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDCBFffLYb1_VQxSgEhn7pupgfHhDIUtJ9jMuWG65vMwZzwE1p9Y70Wz_ImxEcux9RXsrenl5hpZhKho4_JQJxkZIioXFT3DLEqhQQr6UHVAn2yoBfwZxfsUIr8sWC8O6o_vEt9mUIvudxG_nl95tmtNC3OkxLO57VlwCtoKst6I4u7lIn6PKALGXjiC9cEKtdCkVRtIYCfqKCpL8imvq_t9qs_aWW1HivbQ-PNwZL9Mp8B1VnBRZscg", isVeg: false },
      { name: "Veg Tandoori Burger", price: 79, description: "Golden vegetable patty with aromatic tandoori masala and fresh tomatoes", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDCBFffLYb1_VQxSgEhn7pupgfHhDIUtJ9jMuWG65vMwZzwE1p9Y70Wz_ImxEcux9RXsrenl5hpZhKho4_JQJxkZIioXFT3DLEqhQQr6UHVAn2yoBfwZxfsUIr8sWC8O6o_vEt9mUIvudxG_nl95tmtNC3OkxLO57VlwCtoKst6I4u7lIn6PKALGXjiC9cEKtdCkVRtIYCfqKCpL8imvq_t9qs_aWW1HivbQ-PNwZL9Mp8B1VnBRZscg", isVeg: true },
      { name: "Veg Peri Peri Burger", price: 79, description: "Crispy veggie patty with zesty peri peri spices and signature cream", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDCBFffLYb1_VQxSgEhn7pupgfHhDIUtJ9jMuWG65vMwZzwE1p9Y70Wz_ImxEcux9RXsrenl5hpZhKho4_JQJxkZIioXFT3DLEqhQQr6UHVAn2yoBfwZxfsUIr8sWC8O6o_vEt9mUIvudxG_nl95tmtNC3OkxLO57VlwCtoKst6I4u7lIn6PKALGXjiC9cEKtdCkVRtIYCfqKCpL8imvq_t9qs_aWW1HivbQ-PNwZL9Mp8B1VnBRZscg", isVeg: true },
      { name: "Veg Schezwan Burger", price: 79, description: "Vibrant and spicy potato patty coated with premium Schezwan sauce", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDCBFffLYb1_VQxSgEhn7pupgfHhDIUtJ9jMuWG65vMwZzwE1p9Y70Wz_ImxEcux9RXsrenl5hpZhKho4_JQJxkZIioXFT3DLEqhQQr6UHVAn2yoBfwZxfsUIr8sWC8O6o_vEt9mUIvudxG_nl95tmtNC3OkxLO57VlwCtoKst6I4u7lIn6PKALGXjiC9cEKtdCkVRtIYCfqKCpL8imvq_t9qs_aWW1HivbQ-PNwZL9Mp8B1VnBRZscg", isVeg: true }
    ];

    const sandwichItems = [
      { name: "Chicken Tandoori Sandwich", price: 109, description: "Loaded with shredded tandoori chicken, green chutney, cheese", isVeg: false },
      { name: "Chicken Peri Peri Sandwich", price: 109, description: "Zesty peri peri shredded chicken stuffed in toasted bread slices", isVeg: false },
      { name: "Veg Tandoori Sandwich", price: 99, description: "Toasted sandwich with spiced tandoori cottage cheese and vegetables", isVeg: true },
      { name: "Veg Peri Peri Sandwich", price: 99, description: "Fresh garden vegetables with spicy peri peri mayo and loaded cheese", isVeg: true }
    ];

    const pastaItems = [
      { name: "Chicken White Pasta", price: 160, description: "Creamy cheesy white sauce with juicy chicken and Italian herbs", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCvPpvptDUsVYeBGrC-JHAWC-XWd8krjClamnEJeaOt8ho2TMHisvcKIQvuQpBUdoiZDIuBrsJh9IOwk2FE2YNxIhPQLvUMy2Sa0TBB3v4P7lyaNBJQQBvgpIzAPXlvJK5oOdoxoYVEioBrQYaZQmM5j68yBEs1OOORIb6JLYL4ws5TcGzcgvQAuLMKVXRueEGBYQl1b0_ExDhaYOdcYuAL2Rpu0RJdAZLmsf2IjX-TpeHvq686njkyQQ", isVeg: false },
      { name: "Chicken Red Pasta", price: 160, description: "Spicy tang red tomato sauce with chicken strips and melted mozzarella", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCvPpvptDUsVYeBGrC-JHAWC-XWd8krjClamnEJeaOt8ho2TMHisvcKIQvuQpBUdoiZDIuBrsJh9IOwk2FE2YNxIhPQLvUMy2Sa0TBB3v4P7lyaNBJQQBvgpIzAPXlvJK5oOdoxoYVEioBrQYaZQmM5j68yBEs1OOORIb6JLYL4ws5TcGzcgvQAuLMKVXRueEGBYQl1b0_ExDhaYOdcYuAL2Rpu0RJdAZLmsf2IjX-TpeHvq686njkyQQ", isVeg: false },
      { name: "Veg White Pasta", price: 140, description: "Rich, decadent, creamy white béchamel sauce with vegetables", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCvPpvptDUsVYeBGrC-JHAWC-XWd8krjClamnEJeaOt8ho2TMHisvcKIQvuQpBUdoiZDIuBrsJh9IOwk2FE2YNxIhPQLvUMy2Sa0TBB3v4P7lyaNBJQQBvgpIzAPXlvJK5oOdoxoYVEioBrQYaZQmM5j68yBEs1OOORIb6JLYL4ws5TcGzcgvQAuLMKVXRueEGBYQl1b0_ExDhaYOdcYuAL2Rpu0RJdAZLmsf2IjX-TpeHvq686njkyQQ", isVeg: true },
      { name: "Veg Red Pasta", price: 140, description: "Fresh garlic tomato sauce with capsicum, olives, corn, and basil", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCvPpvptDUsVYeBGrC-JHAWC-XWd8krjClamnEJeaOt8ho2TMHisvcKIQvuQpBUdoiZDIuBrsJh9IOwk2FE2YNxIhPQLvUMy2Sa0TBB3v4P7lyaNBJQQBvgpIzAPXlvJK5oOdoxoYVEioBrQYaZQmM5j68yBEs1OOORIb6JLYL4ws5TcGzcgvQAuLMKVXRueEGBYQl1b0_ExDhaYOdcYuAL2Rpu0RJdAZLmsf2IjX-TpeHvq686njkyQQ", isVeg: true }
    ];

    const filterFn = (item: any) => {
      if (!pizzaBurgerSearchQuery) return true;
      const query = pizzaBurgerSearchQuery.toLowerCase();
      return item.name.toLowerCase().includes(query) || (item.description && item.description.toLowerCase().includes(query));
    };

    const filteredPizzas = pizzaItems.filter(filterFn);
    const filteredBurgers = burgerItems.filter(filterFn);
    const filteredSandwiches = sandwichItems.filter(filterFn);
    const filteredPastas = pastaItems.filter(filterFn);

    const hasAnyResults = filteredPizzas.length > 0 || filteredBurgers.length > 0 || filteredSandwiches.length > 0 || filteredPastas.length > 0;

    return (
      <div id="pizza-burger-view" className="min-h-screen bg-[#fbf9f9] text-[#1b1c1c] font-sans pb-16 selection:bg-[#ff6b00]/10 selection:text-[#a04100] relative overflow-hidden">
        
        {/* Floating Atmosphere Elements */}
        <div className="fixed top-20 right-[-5%] w-64 h-64 bg-[#a04100]/5 blur-[100px] rounded-full -z-10 pointer-events-none" />
        <div className="fixed bottom-20 left-[-5%] w-64 h-64 bg-[#ff6b00]/5 blur-[100px] rounded-full -z-10 pointer-events-none" />

        {/* Top Navigation Bar */}
        <header className="sticky top-0 w-full z-50 bg-[#fbf9f9]/80 backdrop-blur-md border-b border-[#e3e2e2]/40 shadow-sm transition-all">
          <div className="flex items-center justify-between h-16 px-5 max-w-xl mx-auto">
            <button 
              onClick={onBackToStreet}
              aria-label="Go Back" 
              className="active:scale-95 transition-transform text-[#a04100] flex items-center justify-center hover:bg-neutral-100 p-1.5 rounded-full"
            >
              <ChevronLeft className="h-6 w-6 stroke-[2.5]" />
            </button>
            
            <AnimatePresence mode="wait">
              {!isPizzaBurgerSearchOpen ? (
                <motion.h1 
                  key="title"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="font-headline text-2xl font-black text-[#a04100] tracking-tight"
                >
                  Pizza &amp; Burger
                </motion.h1>
              ) : (
                <motion.div 
                  key="search-input"
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "100%" }}
                  exit={{ opacity: 0, width: 0 }}
                  className="flex-grow mx-4"
                >
                  <input 
                    type="text"
                    value={pizzaBurgerSearchQuery}
                    onChange={(e) => setPizzaBurgerSearchQuery(e.target.value)}
                    placeholder="Search menu items..."
                    className="w-full bg-neutral-100 border border-neutral-200 rounded-full px-4 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#ff6b00] text-neutral-800 font-medium"
                    autoFocus
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              onClick={() => {
                setIsPizzaBurgerSearchOpen(!isPizzaBurgerSearchOpen);
                if (isPizzaBurgerSearchOpen) {
                  setPizzaBurgerSearchQuery("");
                }
              }}
              className="active:scale-95 transition-transform text-[#a04100] flex items-center justify-center hover:bg-neutral-100 p-1.5 rounded-full text-xs font-bold"
            >
              {isPizzaBurgerSearchOpen ? (
                <span className="text-xs font-bold text-[#8e7164] hover:text-[#a04100] px-1">Cancel</span>
              ) : (
                <Search className="h-5 w-5 stroke-[2.5]" />
              )}
            </button>
          </div>
        </header>

        <main className="max-w-xl mx-auto px-5 pt-4 space-y-8 relative z-10">
          
          {/* Hero Section: Dynamic Pizza-Burger Slider Carousel */}
          {!pizzaBurgerSearchQuery && (
            <section className="relative w-full aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-2xl shadow-sm bg-[#e9e8e7] group">
              <div 
                className="flex h-full transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${pizzaBurgerCarouselIdx * 100}%)` }}
              >
                {PIZZA_BURGER_CAROUSEL_SLIDES.map((slide, sIdx) => (
                  <div key={sIdx} className="w-full h-full flex-shrink-0 relative">
                    <img 
                      alt={slide.title} 
                      className="w-full h-full object-cover animate-fade-in" 
                      src={slide.image}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-5" />
                    <div className="absolute bottom-5 left-5 right-5 text-white z-10">
                      <span className="bg-[#ff6b00] text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider w-fit mb-2 inline-block">
                        {slide.badge}
                      </span>
                      <h2 className="text-white font-headline text-xl md:text-2xl font-black leading-tight drop-shadow-sm">
                        {slide.title}
                      </h2>
                      <p className="text-white/80 text-xs mt-1 font-medium leading-relaxed">
                        {slide.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Slider Controls */}
              <div className="absolute bottom-4 right-4 z-20 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button 
                  onClick={() => setPizzaBurgerCarouselIdx((prev) => (prev - 1 + PIZZA_BURGER_CAROUSEL_SLIDES.length) % PIZZA_BURGER_CAROUSEL_SLIDES.length)}
                  className="w-8 h-8 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center text-[#a04100] shadow-sm hover:bg-white active:scale-90 transition-transform"
                >
                  <ChevronLeft className="h-4.5 w-4.5 stroke-[2.5]" />
                </button>
                <button 
                  onClick={() => setPizzaBurgerCarouselIdx((prev) => (prev + 1) % PIZZA_BURGER_CAROUSEL_SLIDES.length)}
                  className="w-8 h-8 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center text-[#a04100] shadow-sm hover:bg-white active:scale-90 transition-transform"
                >
                  <ChevronRight className="h-4.5 w-4.5 stroke-[2.5]" />
                </button>
              </div>

              {/* Indicators */}
              <div className="absolute bottom-4 left-5 flex gap-1.5 z-20">
                {PIZZA_BURGER_CAROUSEL_SLIDES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPizzaBurgerCarouselIdx(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === pizzaBurgerCarouselIdx ? "w-6 bg-[#ff6b00]" : "w-1.5 bg-white/50 hover:bg-white/80"
                    }`}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Menu Content: Category Tab Quick Filters (Sticky) */}
          {!pizzaBurgerSearchQuery && (
            <div className="sticky top-16 z-40 bg-[#fbf9f9]/95 backdrop-blur-md py-3 overflow-x-auto scrollbar-none border-b border-[#e3e2e2]/40 -mx-5 px-5">
              <div className="flex gap-2.5">
                {[
                  { id: "pizzas", name: "Pizzas" },
                  { id: "burgers", name: "Burgers" },
                  { id: "sandwiches", name: "Sandwiches" },
                  { id: "pasta", name: "Pasta" }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleScrollToPizzaBurgerSection(cat.id)}
                    className={`px-4.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all duration-300 flex-shrink-0 border ${
                      activePizzaBurgerCategory === cat.id
                        ? "bg-[#ff6b00] text-white border-[#ff6b00] shadow-sm"
                        : "bg-white text-[#8e7164] border-neutral-200/50 hover:text-[#a04100] hover:border-[#a04100]/40"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Search Result Header */}
          {pizzaBurgerSearchQuery && (
            <div className="text-xs text-[#8e7164] font-bold">
              Showing results for "{pizzaBurgerSearchQuery}"
            </div>
          )}

          {/* No results placeholder */}
          {!hasAnyResults && (
            <div className="text-center py-12 space-y-3 bg-white rounded-3xl border border-neutral-100 shadow-xs">
              <Utensils className="h-8 w-8 text-neutral-300 mx-auto animate-bounce" />
              <p className="font-headline font-bold text-neutral-500 text-sm">No items match your search.</p>
              <button 
                onClick={() => setPizzaBurgerSearchQuery("")}
                className="text-xs font-extrabold text-[#ff6b00] hover:underline"
              >
                Clear Search
              </button>
            </div>
          )}

          {/* Category Sections */}
          <div className="space-y-12">
            
            {/* PIZZAS SECTION */}
            {filteredPizzas.length > 0 && (
              <section id="pizzas" className="scroll-mt-36 space-y-5">
                <div className="flex items-center justify-between border-b border-neutral-200/50 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#ff6b00]/10 p-1.5 rounded-lg text-[#ff6b00] inline-block">
                      <Flame className="h-5 w-5 fill-[#ff6b00]/20" />
                    </span>
                    <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Pizzas</h3>
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-wider text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full">
                    Freshly Baked
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredPizzas.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="bg-white rounded-2xl p-4 shadow-xs border border-neutral-100 flex gap-4 active:scale-[0.98] transition-transform group"
                    >
                      <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-50 border border-neutral-100/50">
                        <img 
                          alt={item.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                          src={item.image}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-grow min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-1">
                            <h4 className="font-headline font-bold text-[#1b1c1c] text-xs truncate group-hover:text-[#ff6b00] transition-colors">
                              {item.name}
                            </h4>
                            <span className="text-[#ff6b00] font-headline font-extrabold text-xs flex-shrink-0">
                              ₹{item.price}
                            </span>
                          </div>
                          <p className="text-[10px] text-neutral-400 mt-1 line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 mt-2">
                          <span className={`inline-block w-2 h-2 rounded-full ${item.isVeg ? "bg-emerald-500" : "bg-red-500"}`} />
                          <span className="text-[8px] uppercase tracking-wider font-extrabold text-neutral-400">
                            {item.isVeg ? "Vegetarian" : "Non-Veg"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* BURGERS SECTION */}
            {filteredBurgers.length > 0 && (
              <section id="burgers" className="scroll-mt-36 space-y-5">
                <div className="flex items-center justify-between border-b border-neutral-200/50 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#ff6b00]/10 p-1.5 rounded-lg text-[#ff6b00] inline-block">
                      <Flame className="h-5 w-5 fill-[#ff6b00]/20" />
                    </span>
                    <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Burgers</h3>
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-wider text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full">
                    Flame Grilled
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredBurgers.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="bg-white rounded-2xl p-4 shadow-xs border border-neutral-100 flex gap-4 active:scale-[0.98] transition-transform group"
                    >
                      <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-50 border border-neutral-100/50">
                        <img 
                          alt={item.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                          src={item.image}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-grow min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-1">
                            <h4 className="font-headline font-bold text-[#1b1c1c] text-xs truncate group-hover:text-[#ff6b00] transition-colors">
                              {item.name}
                            </h4>
                            <span className="text-[#ff6b00] font-headline font-extrabold text-xs flex-shrink-0">
                              ₹{item.price}
                            </span>
                          </div>
                          <p className="text-[10px] text-neutral-400 mt-1 line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 mt-2">
                          <span className={`inline-block w-2 h-2 rounded-full ${item.isVeg ? "bg-emerald-500" : "bg-red-500"}`} />
                          <span className="text-[8px] uppercase tracking-wider font-extrabold text-neutral-400">
                            {item.isVeg ? "Vegetarian" : "Non-Veg"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* SANDWICHES SECTION */}
            {filteredSandwiches.length > 0 && (
              <section id="sandwiches" className="scroll-mt-36 space-y-5">
                <div className="flex items-center justify-between border-b border-neutral-200/50 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#ff6b00]/10 p-1.5 rounded-lg text-[#ff6b00] inline-block">
                      <Layers className="h-5 w-5" />
                    </span>
                    <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Sandwiches</h3>
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-wider text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full">
                    Gourmet Toasties
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredSandwiches.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="bg-white rounded-2xl p-4 shadow-xs border border-neutral-100 flex gap-4 active:scale-[0.98] transition-transform group"
                    >
                      <div className="w-14 h-14 rounded-lg bg-neutral-100 flex items-center justify-center flex-shrink-0 text-[#ff6b00] border border-neutral-200/30">
                        <Layers className="h-6 w-6 stroke-[2]" />
                      </div>
                      <div className="flex-grow min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-1">
                            <h4 className="font-headline font-bold text-[#1b1c1c] text-xs truncate group-hover:text-[#ff6b00] transition-colors">
                              {item.name}
                            </h4>
                            <span className="text-[#ff6b00] font-headline font-extrabold text-xs flex-shrink-0">
                              ₹{item.price}
                            </span>
                          </div>
                          <p className="text-[10px] text-neutral-400 mt-1 line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 mt-2">
                          <span className={`inline-block w-2 h-2 rounded-full ${item.isVeg ? "bg-emerald-500" : "bg-red-500"}`} />
                          <span className="text-[8px] uppercase tracking-wider font-extrabold text-neutral-400">
                            {item.isVeg ? "Vegetarian" : "Non-Veg"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* PASTA SECTION */}
            {filteredPastas.length > 0 && (
              <section id="pasta" className="scroll-mt-36 space-y-5">
                <div className="flex items-center justify-between border-b border-neutral-200/50 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#ff6b00]/10 p-1.5 rounded-lg text-[#ff6b00] inline-block">
                      <Utensils className="h-5 w-5" />
                    </span>
                    <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Pasta</h3>
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-wider text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full">
                    Sizzling Pastas
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredPastas.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="bg-white rounded-2xl p-4 shadow-xs border border-neutral-100 flex gap-4 active:scale-[0.98] transition-transform group"
                    >
                      <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-50 border border-neutral-100/50">
                        <img 
                          alt={item.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                          src={item.image}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-grow min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-1">
                            <h4 className="font-headline font-bold text-[#1b1c1c] text-xs truncate group-hover:text-[#ff6b00] transition-colors">
                              {item.name}
                            </h4>
                            <span className="text-[#ff6b00] font-headline font-extrabold text-xs flex-shrink-0">
                              ₹{item.price}
                            </span>
                          </div>
                          <p className="text-[10px] text-neutral-400 mt-1 line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 mt-2">
                          <span className={`inline-block w-2 h-2 rounded-full ${item.isVeg ? "bg-emerald-500" : "bg-red-500"}`} />
                          <span className="text-[8px] uppercase tracking-wider font-extrabold text-neutral-400">
                            {item.isVeg ? "Vegetarian" : "Non-Veg"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

          </div>

          {/* Thank You / Favorite Footer from Reference */}
          <footer className="mt-16 text-center py-8">
            <div className="border-t border-neutral-200/50 pt-6 pb-4">
              <div className="flex items-center justify-center gap-2 text-[#ff6b00] mb-2">
                <span className="text-red-500">❤️</span>
                <span className="font-headline font-extrabold text-sm italic">Thank you for visiting! Have a great meal!</span>
                <span className="text-red-500">❤️</span>
              </div>
              <p className="text-[#8e7164] text-[10px] font-bold uppercase tracking-widest mt-1">
                Metro Street Food • Pizza &amp; Burger
              </p>
              <p className="text-neutral-400 text-[9px] mt-4 font-medium">
                © 2026 Metro Street Food. All rights reserved.
              </p>
            </div>
          </footer>

        </main>
      </div>
    );
  }

  // If House of Biryani, show the custom designed view matching the provided HTML layout
  if (isBiryani) {
    return (
      <div id="biryani-view" className="min-h-screen bg-[#fbf9f9] text-[#1b1c1c] font-sans pb-16 selection:bg-[#ff6b00]/10 selection:text-[#a04100] relative overflow-hidden">
        
        {/* Floating Atmosphere Elements */}
        <div className="fixed top-20 right-[-5%] w-64 h-64 bg-[#a04100]/5 blur-[100px] rounded-full -z-10 pointer-events-none" />
        <div className="fixed bottom-20 left-[-5%] w-64 h-64 bg-[#ff6b00]/5 blur-[100px] rounded-full -z-10 pointer-events-none" />

        {/* Top Navigation Bar: Glass effect */}
        <header className="sticky top-0 w-full z-50 bg-[#fbf9f9]/80 backdrop-blur-md border-b border-[#e3e2e2]/40 shadow-sm">
          <div className="flex items-center h-16 px-5 max-w-xl mx-auto">
            <button 
              onClick={onBackToStreet}
              aria-label="Go Back" 
              className="mr-4 active:scale-95 transition-transform text-[#a04100] flex items-center justify-center hover:bg-neutral-100 p-1.5 rounded-full"
            >
              <ChevronLeft className="h-6 w-6 stroke-[2.5]" />
            </button>
            <h1 className="font-headline text-2xl font-black text-[#a04100] tracking-tight">House of Biryani</h1>
          </div>
        </header>

        <main className="max-w-xl mx-auto px-5 pt-4 space-y-8 relative z-10">
          
          {/* Hero Section: High-Impact Image Slider Carousel */}
          <section className="relative w-full aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-2xl shadow-sm bg-[#e9e8e7] group">
            <div 
              className="flex h-full transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${biryaniCarouselIdx * 100}%)` }}
            >
              {BIRYANI_CAROUSEL_SLIDES.map((slide, sIdx) => (
                <div key={sIdx} className="w-full h-full flex-shrink-0 relative">
                  <img 
                    alt={slide.title} 
                    className="w-full h-full object-cover animate-fade-in carousel-image" 
                    src={slide.image}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-5" />
                  <div className="absolute bottom-5 left-5 right-5 text-white z-10">
                    <span className="bg-[#ff6b00] text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider w-fit mb-2 inline-block">
                      {slide.badge}
                    </span>
                    <h2 className="text-white font-headline text-xl md:text-2xl font-black leading-tight drop-shadow-sm">
                      {slide.title}
                    </h2>
                    <p className="text-white/80 text-xs mt-1 font-medium leading-relaxed">
                      {slide.subtitle}
                    </p>
                    {slide.tagline && (
                      <p className="text-[#ffed4a] text-xs font-bold mt-1 tracking-wide italic drop-shadow">
                        "{slide.tagline}"
                      </p>
                    )}
                    {slide.features && (
                      <div className="flex flex-wrap gap-1.5 mt-2.5">
                        {slide.features.map((feat, fIdx) => (
                          <span 
                            key={fIdx} 
                            className="bg-black/50 backdrop-blur-md border border-white/10 px-2.5 py-0.5 rounded-full flex items-center gap-1 text-[8px] md:text-[9px] text-white/95 uppercase tracking-wider font-extrabold"
                          >
                            {feat.icon === "Clock" && <Clock className="h-2.5 w-2.5 text-amber-400" />}
                            {feat.icon === "Leaf" && <Leaf className="h-2.5 w-2.5 text-emerald-400" />}
                            {feat.icon === "Flame" && <Flame className="h-2.5 w-2.5 text-orange-400 animate-pulse" />}
                            {feat.icon === "Award" && <Award className="h-2.5 w-2.5 text-yellow-400" />}
                            {feat.icon === "Sparkles" && <Sparkles className="h-2.5 w-2.5 text-pink-400" />}
                            {feat.icon === "Utensils" && <Utensils className="h-2.5 w-2.5 text-sky-400" />}
                            {feat.icon === "ChefHat" && <ChefHat className="h-2.5 w-2.5 text-red-400" />}
                            {feat.text}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Slider Controls */}
            <div className="absolute bottom-4 right-4 z-20 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button 
                onClick={() => setBiryaniCarouselIdx((prev) => (prev - 1 + BIRYANI_CAROUSEL_SLIDES.length) % BIRYANI_CAROUSEL_SLIDES.length)}
                className="w-8 h-8 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center text-[#a04100] shadow-sm hover:bg-white active:scale-90 transition-transform"
              >
                <ChevronLeft className="h-4.5 w-4.5 stroke-[2.5]" />
              </button>
              <button 
                onClick={() => setBiryaniCarouselIdx((prev) => (prev + 1) % BIRYANI_CAROUSEL_SLIDES.length)}
                className="w-8 h-8 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center text-[#a04100] shadow-sm hover:bg-white active:scale-90 transition-transform"
              >
                <ChevronRight className="h-4.5 w-4.5 stroke-[2.5]" />
              </button>
            </div>

            {/* Indicators */}
            <div className="absolute bottom-4 left-5 flex gap-1.5 z-20">
              {BIRYANI_CAROUSEL_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setBiryaniCarouselIdx(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === biryaniCarouselIdx ? "w-6 bg-[#ff6b00]" : "w-1.5 bg-white/50 hover:bg-white/80"
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </section>

          {/* Menu Content: Category Tab Quick Filters (Sticky) */}
          <div className="sticky top-16 z-40 bg-[#fbf9f9]/95 backdrop-blur-md py-3 overflow-x-auto scrollbar-none border-b border-[#e3e2e2]/40 -mx-5 px-5">
            <div className="flex gap-2.5">
              {[
                { id: "chicken-specialties", name: "Chicken Dum" },
                { id: "other-biryanis", name: "Mutton Biryani" },
                { id: "chinese-starters", name: "Chinese & Starters" }
              ].map((tab) => {
                const isActive = activeBiryaniCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleScrollToBiryaniSection(tab.id)}
                    className={`whitespace-nowrap px-4 py-2 rounded-full font-headline text-xs font-black tracking-wide transition-all duration-200 active:scale-95 ${
                      isActive
                        ? "bg-[#a04100] text-white shadow-sm"
                        : "bg-[#efeded] text-[#5a4136] hover:bg-[#e9e8e7]"
                    }`}
                  >
                    {tab.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 1: Chicken Specialties */}
          <section id="chicken-specialties" className="scroll-mt-32 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-1 h-6 bg-[#ff6b00] rounded-full" />
              <h3 className="font-headline text-lg font-black text-[#1b1c1c] tracking-tight">Chicken Specialties</h3>
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-5 space-y-5">
              {CHICKEN_SPECIALTIES_ITEMS.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 group cursor-pointer pb-4 border-b border-neutral-50 last:border-0 last:pb-0">
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-[#efeded] border border-neutral-100 shadow-sm group-hover:scale-105 transition-transform duration-300">
                    <img 
                      alt={item.name} 
                      className="w-full h-full object-cover" 
                      src={item.image}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <div className="flex items-end justify-between w-full">
                      <span className="font-headline font-extrabold text-[#1b1c1c] text-sm group-hover:text-[#a04100] transition-colors truncate pr-2">
                        {item.name}
                      </span>
                      <div className="flex-grow border-b border-dotted border-neutral-100 mx-2.5 mb-1 group-hover:border-[#a04100]/30 transition-colors" />
                      <span className="font-headline font-black text-[#a04100] text-sm flex-shrink-0">
                        ₹{item.price}
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-500 mt-1 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: Other Biryanis & Veg */}
          <section id="other-biryanis" className="scroll-mt-32 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-1 h-6 bg-[#ff6b00] rounded-full" />
              <h3 className="font-headline text-lg font-black text-[#1b1c1c] tracking-tight">Other Biryanis &amp; Veg</h3>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-5 space-y-5">
              {OTHER_BIRYANI_ITEMS.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 group cursor-pointer pb-4 border-b border-neutral-50 last:border-0 last:pb-0">
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-[#efeded] border border-neutral-100 shadow-sm group-hover:scale-105 transition-transform duration-300">
                    <img 
                      alt={item.name} 
                      className="w-full h-full object-cover" 
                      src={item.image}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <div className="flex items-end justify-between w-full">
                      <span className="font-headline font-extrabold text-[#1b1c1c] text-sm group-hover:text-[#a04100] transition-colors truncate pr-2">
                        {item.name}
                      </span>
                      <div className="flex-grow border-b border-dotted border-neutral-100 mx-2.5 mb-1 group-hover:border-[#a04100]/30 transition-colors" />
                      <span className="font-headline font-black text-[#a04100] text-sm flex-shrink-0">
                        ₹{item.price}
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-500 mt-1 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Chinese & Starters */}
          <section id="chinese-starters" className="scroll-mt-32 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-1 h-6 bg-[#ff6b00] rounded-full" />
              <h3 className="font-headline text-lg font-black text-[#1b1c1c] tracking-tight">Chinese &amp; Starters</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Rice & Noodles */}
              <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-5 space-y-4">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#8e7164] block border-b border-neutral-100 pb-2">
                  Rice &amp; Noodles
                </span>
                <div className="space-y-4">
                  {CHINESE_RICE_ITEMS.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 group cursor-pointer">
                      <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-[#efeded] border border-neutral-100 group-hover:scale-105 transition-transform duration-300">
                        <img 
                          alt={item.name} 
                          className="w-full h-full object-cover" 
                          src={item.image}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="flex items-end justify-between w-full">
                          <span className="font-headline font-bold text-[#1b1c1c] text-xs group-hover:text-[#a04100] transition-colors truncate">
                            {item.name}
                          </span>
                          <div className="flex-grow border-b border-dotted border-neutral-100 mx-1.5 mb-1 group-hover:border-[#a04100]/30 transition-colors" />
                          <span className="font-headline font-extrabold text-[#a04100] text-xs flex-shrink-0">
                            ₹{item.price}
                          </span>
                        </div>
                        <p className="text-[10px] text-neutral-400 mt-0.5 line-clamp-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Appetizers & Starters */}
              <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-5 space-y-4">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#8e7164] block border-b border-neutral-100 pb-2">
                  Appetizers &amp; Starters
                </span>
                <div className="space-y-4">
                  {CHINESE_STARTER_ITEMS.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 group cursor-pointer">
                      <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-[#efeded] border border-neutral-100 group-hover:scale-105 transition-transform duration-300">
                        <img 
                          alt={item.name} 
                          className="w-full h-full object-cover" 
                          src={item.image}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="flex items-end justify-between w-full">
                          <span className="font-headline font-bold text-[#1b1c1c] text-xs group-hover:text-[#a04100] transition-colors truncate">
                            {item.name}
                          </span>
                          <div className="flex-grow border-b border-dotted border-neutral-100 mx-1.5 mb-1 group-hover:border-[#a04100]/30 transition-colors" />
                          <span className="font-headline font-extrabold text-[#a04100] text-xs flex-shrink-0">
                            ₹{item.price}
                          </span>
                        </div>
                        <p className="text-[10px] text-neutral-400 mt-0.5 line-clamp-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Footer / Contact Info */}
          <footer className="pt-8 text-center">
            <div className="border-t border-neutral-200/50 pt-6 pb-4">
              <p className="font-headline text-lg font-black text-[#a04100] mb-1">House of Biryani</p>
              <p className="text-[#8e7164] text-xs font-medium">Authentic Street-Style Biryani &amp; More</p>
              
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#a04100]/5 text-[#a04100] shadow-xs">
                  <Utensils className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#a04100]/5 text-[#a04100] shadow-xs">
                  <Star className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#a04100]/5 text-[#a04100] shadow-xs">
                  <Sparkles className="h-4 w-4" />
                </div>
              </div>
              <p className="text-neutral-400 text-[10px] mt-6 font-medium">
                © 2026 Metro Street Food. All rights reserved.
              </p>
            </div>
          </footer>

        </main>
      </div>
    );
  }

  // If NOT Cafe/Shakes, show an elegant custom view for the other shops using same light design style
  if (!isCafe) {
    const extraData = GENERIC_SHOPS_DATA[shop.id] || GENERIC_SHOPS_DATA["pizza_burger"];
    return (
      <div className="min-h-screen bg-[#fbf9f9] text-[#1b1c1c] font-sans">
        {/* Simple clean Header */}
        <header className="sticky top-0 z-50 bg-[#fbf9f9]/90 backdrop-blur-md border-b border-[#e3e2e2] px-4 py-4 flex items-center justify-between shadow-sm">
          <button
            onClick={onBackToStreet}
            className="flex items-center space-x-1 text-sm font-bold transition-opacity hover:opacity-75"
            style={{ color: extraData.themeColor }}
          >
            <ChevronLeft className="h-5 w-5" />
            <span>Back</span>
          </button>
          <div className="flex items-center space-x-1.5 justify-center flex-grow pr-10">
            <Utensils className="h-4.5 w-4.5" style={{ color: extraData.themeColor }} />
            <span className="font-headline font-extrabold text-lg" style={{ color: extraData.themeColor }}>
              {extraData.brandName}
            </span>
          </div>
        </header>

        {/* Hero image banner */}
        <main className="max-w-xl mx-auto px-4 py-6 space-y-8">
          <div className="relative rounded-2xl overflow-hidden aspect-[16/9] shadow-sm">
            <img src={extraData.heroImage} className="w-full h-full object-cover" alt={extraData.brandName} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-5">
              <h2 className="text-2xl font-headline font-black text-white">{shop.name}</h2>
            </div>
          </div>

          {/* Menus */}
          {extraData.sections.map((section) => (
            <div key={section.title} className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#e3e2e2] pb-2">
                <h3 className="font-headline font-bold text-lg" style={{ color: extraData.themeColor }}>
                  {section.title}
                </h3>
                <span className="text-xs uppercase font-bold tracking-wider text-neutral-500">{section.label}</span>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {section.items.map((item) => (
                  <div key={item.name} className="bg-white border border-[#e3e2e2] rounded-[20px] p-4 flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-[#efeded]">
                      <img className="w-full h-full object-cover" src={item.image} alt={item.name} />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-headline font-semibold text-sm text-[#1b1c1c]">{item.name}</h4>
                      <p className="text-xs text-neutral-500 mt-0.5">{item.description}</p>
                    </div>
                    <div className="font-headline font-extrabold text-sm" style={{ color: extraData.themeColor }}>
                      {item.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </main>
      </div>
    );
  }

  return (
    <div id="cafe-view" className="min-h-screen bg-[#fbf9f9] text-[#1b1c1c] font-sans pb-16 selection:bg-[#ff6b00]/10 selection:text-[#a04100]">
      
      {/* TopAppBar: Pure clean layout. Arrow Back on left, title "Star Cafe" in middle. No search, no cart, no hamburger */}
      <header className="sticky top-0 left-0 w-full z-50 bg-[#fbf9f9]/90 backdrop-blur-xl border-b border-[#e3e2e2]/40 shadow-sm">
        <div className="flex items-center justify-between px-5 h-16 w-full max-w-xl mx-auto">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToStreet}
              className="active:scale-95 duration-150 ease-in-out hover:opacity-80 transition-all text-[#a04100] flex items-center justify-center p-1 rounded-full hover:bg-neutral-100"
              aria-label="Go Back"
            >
              <ChevronLeft className="h-6 w-6 stroke-[2.5]" />
            </button>
            <h1 className="font-headline text-2xl font-extrabold tracking-tight text-[#a04100]">
              Star Cafe
            </h1>
          </div>
          {/* Omitted all interactive search/hamburger/basket icons per user instructions */}
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-xl mx-auto">
        
        {/* High-Impact Image Slider Carousel */}
        <section className="relative w-full overflow-hidden aspect-[4/3] md:aspect-[16/10] bg-[#e9e8e7]">
          <div 
            className="flex transition-transform duration-500 ease-out h-full"
            style={{ transform: `translateX(-${currentIdx * 100}%)` }}
          >
            {CAROUSEL_SLIDES.map((slide, sIdx) => (
              <div key={sIdx} className="w-full h-full flex-shrink-0 relative">
                <img 
                  className="w-full h-full object-cover" 
                  src={slide.image} 
                  alt={slide.title} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex items-end p-5" />
                <div className="absolute bottom-5 left-5 right-5 text-white z-10 space-y-1">
                  <span className="inline-block px-2.5 py-1 bg-[#ff6b00] text-white text-[10px] font-bold uppercase tracking-wider rounded-lg mb-1.5 shadow-sm">
                    {slide.badge}
                  </span>
                  <h2 className="font-headline text-xl md:text-2xl font-black tracking-tight leading-tight drop-shadow-sm">
                    {slide.title}
                  </h2>
                </div>
              </div>
            ))}
          </div>

          {/* Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {CAROUSEL_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIdx(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === currentIdx ? "w-8 bg-[#ff6b00]" : "w-2 bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </section>

        {/* Category Quick Filters (Sticky) */}
        <div className="sticky top-16 z-40 bg-[#fbf9f9]/90 backdrop-blur-md py-4 overflow-x-auto scrollbar-none border-b border-[#e3e2e2]/30 shadow-sm">
          <div className="flex gap-2.5 px-5">
            {[
              { id: "tea-items", name: "Tea Items" },
              { id: "bakery-items", name: "Bakery Items" },
              { id: "special-teas", name: "Special Teas" },
              { id: "paan", name: "Sweet Paan" }
            ].map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleScrollToSection(tab.id)}
                  className={`whitespace-nowrap px-4 py-2.5 rounded-xl font-headline text-xs font-extrabold tracking-wide transition-all duration-200 active:scale-95 ${
                    isActive
                      ? "bg-[#ff6b00] text-white shadow-sm"
                      : "bg-[#efeded] text-[#5a4136] hover:bg-[#e9e8e7]"
                  }`}
                >
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sections Wrapper */}
        <div className="px-5 py-7 flex flex-col gap-10">

          {/* Section 1: Tea Items */}
          <section id="tea-items" className="scroll-mt-36">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Tea Items</h3>
              <div className="h-px flex-grow ml-4 bg-[#e3e2e2]"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Card 1: Irani Chai (Full) */}
              <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#e3e2e2]/40 flex items-center gap-4 transition-all active:scale-[0.98]">
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-[#efeded] border border-neutral-100 shadow-inner">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCw9B1zYsLTmDw5zMSYO75BxhR66bt56BIbC6kXSdH3-jG_QT6MpXZ3T56WZTKV54uPGzlUdP889ez8zC8GRfN07akRHoyCmlXQXcQ70ciMr4a1lXdJ42BLo5c-Pr9vOtRD4YfVrEp_kokBBJA7ji5B9a0gM-ZjBhs6gFvUAhc2HfufBRzVz0WBghj58eJiILzJ7Nwzi0QrkDsRPCxJcDNM-6Z9QsFMbnP4PVXkDqzC3gDOoCOZNIg_Qg"
                    alt="Irani Chai Full"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-grow">
                  <h4 className="font-headline font-bold text-[#1b1c1c] text-sm leading-tight">Irani Chai (Full)</h4>
                  <p className="text-xs text-[#5a4136]/70 mt-0.5 font-medium">Classic Hyderabadi brew</p>
                </div>
                <div className="text-[#a04100] font-headline font-extrabold text-base">₹20</div>
              </div>

              {/* Card 2: Irani Chai (Single) */}
              <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#e3e2e2]/40 flex items-center gap-4 transition-all active:scale-[0.98]">
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-[#efeded] border border-neutral-100 shadow-inner">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOaOYbi_adSG-c3oN2FmwbgALMgMDlUlZIQHFYoZsaOaNUI4ZWuKclFQt8IYhawQh3DNKCVrXNwvzv10SZ-0VB1wLkqIz1EMRo0yNIg8HVkhrrPo0PEqUzAezBBE1vn9e2hqWR90gGFtmjcyAG9QdLPeM_EtGN2RBapU-FmJnpKM-DD_1JrJJCyVGTYb93zr_eilUt9QB5eUm30INYKK5zpKjxdyvpKmiFWlEnA6mGyGKrCWY8GKKP7w"
                    alt="Irani Chai Single"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-grow">
                  <h4 className="font-headline font-bold text-[#1b1c1c] text-sm leading-tight">Irani Chai (Single)</h4>
                  <p className="text-xs text-[#5a4136]/70 mt-0.5 font-medium">Half portion</p>
                </div>
                <div className="text-[#a04100] font-headline font-extrabold text-base">₹15</div>
              </div>

              {/* Card 3: Allam Bellam */}
              <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#e3e2e2]/40 flex items-center gap-4 transition-all active:scale-[0.98]">
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-[#efeded] border border-neutral-100 shadow-inner">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=300"
                    alt="Allam Bellam"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-grow">
                  <h4 className="font-headline font-bold text-[#1b1c1c] text-sm leading-tight">Allam Bellam</h4>
                  <p className="text-xs text-[#5a4136]/70 mt-0.5 font-medium">Ginger &amp; Jaggery Tea</p>
                </div>
                <div className="text-[#a04100] font-headline font-extrabold text-base">₹25</div>
              </div>

              {/* Card 4: Allam Chai */}
              <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#e3e2e2]/40 flex items-center gap-4 transition-all active:scale-[0.98]">
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-[#efeded] border border-neutral-100 shadow-inner">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=300"
                    alt="Allam Chai"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-grow">
                  <h4 className="font-headline font-bold text-[#1b1c1c] text-sm leading-tight">Allam Chai</h4>
                  <p className="text-xs text-[#5a4136]/70 mt-0.5 font-medium">Spiced Ginger Brew</p>
                </div>
                <div className="text-[#a04100] font-headline font-extrabold text-base">₹20</div>
              </div>

              {/* Card 5: Bellam Chai */}
              <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#e3e2e2]/40 flex items-center gap-4 transition-all active:scale-[0.98]">
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-[#efeded] border border-neutral-100 shadow-inner">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://images.unsplash.com/photo-1563887167-f67fc26dc1e7?auto=format&fit=crop&q=80&w=300"
                    alt="Bellam Chai"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-grow">
                  <h4 className="font-headline font-bold text-[#1b1c1c] text-sm leading-tight">Bellam Chai</h4>
                  <p className="text-xs text-[#5a4136]/70 mt-0.5 font-medium">Traditional Jaggery Tea</p>
                </div>
                <div className="text-[#a04100] font-headline font-extrabold text-base">₹20</div>
              </div>

              {/* Card 6: Metro Special Chai Highlight */}
              <div className="bg-[#ff6b00]/5 rounded-[20px] p-4 border border-[#ff6b00]/20 flex items-center gap-4 transition-all active:scale-[0.98]">
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-[#efeded] border border-[#ff6b00]/10 shadow-inner">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=300"
                    alt="Metro Special Chai"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-grow">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-[#ff6b00] fill-[#ff6b00]" />
                    <h4 className="font-headline font-extrabold text-[#a04100] text-sm leading-tight">Metro Special</h4>
                  </div>
                  <p className="text-xs text-[#5a4136]/70 mt-0.5 font-medium">Signature milk cardamom brew</p>
                </div>
                <div className="text-[#ff6b00] font-headline font-extrabold text-base">₹20</div>
              </div>

            </div>
          </section>

          {/* Section 2: Bakery Items */}
          <section id="bakery-items" className="scroll-mt-36">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Bakery Items</h3>
              <div className="h-px flex-grow ml-4 bg-[#e3e2e2]"></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              
              {/* Asymmetric Large card taking full width (col-span-2) */}
              <div className="col-span-2 relative group overflow-hidden rounded-[20px] shadow-lg aspect-[16/9] bg-neutral-100 border border-[#e3e2e2]/40">
                <img 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGq5yuSAy-NyvTXPpm408r2lJVRd0Qh3J3aRHb75iFkbtynqRBPkIgVB42aj2-090HK98g-x1nPT23_Jf7BGKPCSNS553i7deH3jwdl0xafqyn0KCsDGp6RboSwXrd6x-h7bGma7XlqiYUO7y7k1R96tdLIT5F_0-yaO8ImXBtYwnEJ-swbVlRfZ_t4ufNVKS93SKOisqhdOe9-G-sEskPB-XkZwDqAvqtONJQuM73eHigjcyIdnif-g"
                  alt="Samosa Plate"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 flex flex-col justify-end" />
                <div className="absolute bottom-4 left-4 right-4 z-10 flex justify-between items-end text-white">
                  <div>
                    <span className="inline-block px-2 py-0.5 bg-[#ff6b00] text-white text-[9px] font-bold uppercase tracking-wider rounded-md mb-1.5">
                      Classic Snack
                    </span>
                    <h4 className="font-headline font-extrabold text-base leading-tight">Samosa (Plate)</h4>
                  </div>
                  <span className="text-[#ffdbcc] font-headline font-black text-lg">₹20</span>
                </div>
              </div>

              {/* Square biscuits card */}
              <div className="bg-white rounded-[20px] overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.02)] border border-[#e3e2e2]/40 flex flex-col justify-between aspect-square">
                <div className="h-[55%] w-full bg-[#efeded] overflow-hidden border-b border-neutral-100">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=300"
                    alt="Osmania Biscuits"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-3.5 flex flex-col justify-between flex-grow">
                  <h4 className="font-headline font-extrabold text-[#1b1c1c] text-xs leading-snug">Osmania Biscuits</h4>
                  <div className="text-[#a04100] font-headline font-black text-xs pt-1">
                    ₹5 <span className="text-[#5a4136]/50 text-[10px] font-semibold">/pc</span>
                  </div>
                </div>
              </div>

              {/* Aloo samosa */}
              <div className="bg-white rounded-[20px] overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.02)] border border-[#e3e2e2]/40 flex flex-col justify-between aspect-square">
                <div className="h-[55%] w-full bg-[#efeded] overflow-hidden border-b border-neutral-100">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=300"
                    alt="Aloo Samosa"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-3.5 flex flex-col justify-between flex-grow">
                  <h4 className="font-headline font-extrabold text-[#1b1c1c] text-xs leading-snug">Aloo Samosa</h4>
                  <div className="text-[#a04100] font-headline font-black text-xs pt-1">₹20</div>
                </div>
              </div>

              {/* Egg puff */}
              <div className="bg-white rounded-[20px] overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.02)] border border-[#e3e2e2]/40 flex flex-col justify-between aspect-square">
                <div className="h-[55%] w-full bg-[#efeded] overflow-hidden border-b border-neutral-100">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&q=80&w=300"
                    alt="Egg Puff"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-3.5 flex flex-col justify-between flex-grow">
                  <h4 className="font-headline font-extrabold text-[#1b1c1c] text-xs leading-snug">Egg Puff</h4>
                  <div className="text-[#a04100] font-headline font-black text-xs pt-1">₹25</div>
                </div>
              </div>

              {/* Cream bun */}
              <div className="bg-white rounded-[20px] overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.02)] border border-[#e3e2e2]/40 flex flex-col justify-between aspect-square">
                <div className="h-[55%] w-full bg-[#efeded] overflow-hidden border-b border-neutral-100">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=300"
                    alt="Cream Bun"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-3.5 flex flex-col justify-between flex-grow">
                  <h4 className="font-headline font-extrabold text-[#1b1c1c] text-xs leading-snug">Cream Bun</h4>
                  <div className="text-[#a04100] font-headline font-black text-xs pt-1">₹20</div>
                </div>
              </div>

              {/* Curry Puff (horizontal full-width list card matching Curry Puff) */}
              <div className="col-span-2 bg-white rounded-[20px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#e3e2e2]/40 flex items-center gap-4 transition-all active:scale-[0.98]">
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-[#efeded] border border-neutral-100 shadow-inner">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=300"
                    alt="Curry Puff"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-grow">
                  <h4 className="font-headline font-extrabold text-[#1b1c1c] text-sm leading-tight">Curry Puff</h4>
                  <p className="text-xs text-[#5a4136]/70 mt-0.5 font-medium">Spiced vegetable & potato stuffing</p>
                </div>
                <div className="text-[#a04100] font-headline font-black text-sm">₹25</div>
              </div>

            </div>
          </section>

          {/* Section 3: Special Teas */}
          <section id="special-teas" className="scroll-mt-36">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Special Teas</h3>
              <div className="h-px flex-grow ml-4 bg-[#e3e2e2]"></div>
            </div>

            <div className="space-y-3.5">
              
              {/* Badam Tea */}
              <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#e3e2e2]/40 flex items-center gap-4 transition-all active:scale-[0.98]">
                <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-[#efeded]">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=300"
                    alt="Badam Tea"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-grow">
                  <h4 className="font-headline font-bold text-[#1b1c1c] text-sm leading-tight">Badam Tea</h4>
                  <p className="text-xs text-[#5a4136]/60 font-medium">Nutty &amp; Flavorful Almond Tea</p>
                </div>
                <div className="text-[#a04100] font-headline font-extrabold text-sm">₹25</div>
              </div>

              {/* Pista Badam */}
              <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#e3e2e2]/40 flex items-center gap-4 transition-all active:scale-[0.98]">
                <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-[#efeded]">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&q=80&w=300"
                    alt="Pista Badam"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-grow">
                  <h4 className="font-headline font-bold text-[#1b1c1c] text-sm leading-tight">Pista Badam</h4>
                  <p className="text-xs text-[#5a4136]/60 font-medium">Exotic Almond &amp; Pistachio Blend</p>
                </div>
                <div className="text-[#a04100] font-headline font-extrabold text-sm">₹25</div>
              </div>

              {/* Grid block */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                
                {/* Rose Milk */}
                <div className="bg-white rounded-[20px] p-3 shadow-[0_4px_12px_rgba(0,0,0,0.01)] border border-[#e3e2e2]/40 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg overflow-hidden flex-shrink-0 bg-[#efeded]">
                    <img 
                      className="w-full h-full object-cover" 
                      src="https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&q=80&w=150"
                      alt="Rose Milk"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <span className="font-headline font-bold text-[#1b1c1c] text-xs block truncate">Rose Milk</span>
                    <span className="text-[#a04100] font-headline font-extrabold text-xs">₹25</span>
                  </div>
                </div>

                {/* Coffee */}
                <div className="bg-white rounded-[20px] p-3 shadow-[0_4px_12px_rgba(0,0,0,0.01)] border border-[#e3e2e2]/40 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg overflow-hidden flex-shrink-0 bg-[#efeded]">
                    <img 
                      className="w-full h-full object-cover" 
                      src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=150"
                      alt="Coffee"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <span className="font-headline font-bold text-[#1b1c1c] text-xs block truncate">Coffee</span>
                    <span className="text-[#a04100] font-headline font-extrabold text-xs">₹25</span>
                  </div>
                </div>

                {/* Boost */}
                <div className="bg-white rounded-[20px] p-3 shadow-[0_4px_12px_rgba(0,0,0,0.01)] border border-[#e3e2e2]/40 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg overflow-hidden flex-shrink-0 bg-[#efeded]">
                    <img 
                      className="w-full h-full object-cover" 
                      src="https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&q=80&w=150"
                      alt="Boost"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <span className="font-headline font-bold text-[#1b1c1c] text-xs block truncate">Boost</span>
                    <span className="text-[#a04100] font-headline font-extrabold text-xs">₹25</span>
                  </div>
                </div>

                {/* Horlicks */}
                <div className="bg-white rounded-[20px] p-3 shadow-[0_4px_12px_rgba(0,0,0,0.01)] border border-[#e3e2e2]/40 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg overflow-hidden flex-shrink-0 bg-[#efeded]">
                    <img 
                      className="w-full h-full object-cover" 
                      src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=150"
                      alt="Horlicks"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <span className="font-headline font-bold text-[#1b1c1c] text-xs block truncate">Horlicks</span>
                    <span className="text-[#a04100] font-headline font-extrabold text-xs">₹25</span>
                  </div>
                </div>

              </div>

              {/* Masala Dikashan */}
              <div className="bg-[#e3e2e2]/20 rounded-[20px] p-4 flex items-center gap-4 border border-[#e3e2e2]/10 transition-all active:scale-[0.98]">
                <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-[#efeded]">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=300"
                    alt="Masala Dikashan"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-grow">
                  <h4 className="font-headline font-bold text-[#5a4136] text-sm leading-tight italic">Masala Dikashan</h4>
                  <p className="text-xs text-[#5a4136]/60 font-medium">Dark spiced herbal infusion</p>
                </div>
                <div className="text-[#a04100] font-headline font-extrabold text-sm">₹15</div>
              </div>

            </div>
          </section>

          {/* Section 4: Sweet Paan (Featured Finale) */}
          <section id="paan" className="mt-2 scroll-mt-36">
            <div className="relative overflow-hidden rounded-[24px] bg-[#303031] text-[#f2f0f0] p-6 shadow-xl border border-neutral-700">
              
              <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-[#a04100]/20 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10 flex flex-col justify-between h-full space-y-5">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[#ffb693]">
                    <Award className="h-4 w-4 fill-[#ffb693]" />
                    <span className="text-[10px] uppercase tracking-widest font-bold">Signature Finale</span>
                  </div>
                  <h3 className="font-headline text-xl font-extrabold tracking-tight text-white leading-tight">
                    Metro's Special Sweet Paan
                  </h3>
                  <p className="text-xs text-neutral-300 leading-relaxed font-medium max-w-[65%]">
                    The perfect traditional end to your street food journey.
                  </p>
                </div>

                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-2xl font-headline font-black text-[#ff6b00]">₹30</span>
                  <span className="text-white/40 text-[10px] font-bold uppercase tracking-wider">Best Seller</span>
                </div>
              </div>

              {/* Betel Leaf Right-aligned Image */}
              <div className="absolute right-0 top-0 h-full w-[38%] opacity-60 md:opacity-80 pointer-events-none">
                <img 
                  className="w-full h-full object-cover grayscale brightness-125 select-none paan-image" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDybty-VMU-j-9ZZzNKjT4UAb6QCAbW2DbVQHip3s5f1ReKB_Y2crN_4w2-MGxf0e6IZl6puZSPUZ8pleWgzEubA3O51AD3t9o1bTiCEGL_v8YU2uPmmBU7WVE-T2f_q56adU2zCHd4asIbPyzaEQPWpQUVR5SgPQYLNnarWTXfVv0_wZkBVozM5qmnbvn0s-SU8xNcFUhQeiILqpBeKzO45pKcX1Q-SB0jpyOnOWA7HCSO0tnBHQECGA"
                  alt="Sweet Paanbetel leaf"
                />
              </div>

            </div>
          </section>

        </div>

      </main>

    </div>
  );
}
