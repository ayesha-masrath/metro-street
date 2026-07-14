import React, { useEffect, useState } from "react";
import { ChevronLeft, Sparkles, Award } from "lucide-react";

import { ShopInfo } from "../../data";
import { CAFE_CAROUSEL_SLIDES } from "../../data/cafe";
import { FRUIT_INFUSIONS_DATA, MINT_REFRESHERS_DATA } from "../../data/mojitos";
import { CHOCO_LUST_WAFFLES_DATA, CLASSIC_WAFFLES_DATA } from "../../data/waffles";
import { BIRYANI_CAROUSEL_SLIDES } from "../../data/biryani";

import { useCart } from "../../context/CartContext";
import { OrderableItem } from "../../types/Types";

interface CafeViewProps {
  shop: ShopInfo;
  onBackToStreet: () => void;
}

type PortionSize = "regular" | "large";

interface SizedOrderActionsProps {
  baseId: string;
  name: string;
  image: string;
  regularPrice: number;
  largePrice: number;
  regularLabel: string;
  largeLabel: string;
  buildItem: (item: {
    id: string;
    name: string;
    price: number;
    image: string;
  }) => OrderableItem;
  onAdd: (item: OrderableItem) => void;
  onBuyNow: (item: OrderableItem) => void;
}

function SizedOrderActions({
  baseId,
  name,
  image,
  regularPrice,
  largePrice,
  regularLabel,
  largeLabel,
  buildItem,
  onAdd,
  onBuyNow,
}: SizedOrderActionsProps) {
  const [selectedSize, setSelectedSize] = useState<PortionSize>("regular");

  const activePrice = selectedSize === "regular" ? regularPrice : largePrice;
  const activeLabel = selectedSize === "regular" ? regularLabel : largeLabel;

  const currentItem = buildItem({
    id: `${baseId}-${selectedSize}`,
    name: `${name} (${activeLabel})`,
    price: activePrice,
    image,
  });

  return (
    <div className="mt-2 space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold uppercase tracking-wide text-[#8e7164]">
          Choose size
        </span>
        <button
          type="button"
          onClick={() => setSelectedSize("regular")}
          className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide transition ${
            selectedSize === "regular"
              ? "bg-[#ff6b00] text-white"
              : "border border-[#e3e2e2] bg-white text-[#5a4136] hover:bg-[#f5f3f3]"
          }`}
        >
          {regularLabel}
        </button>
        <button
          type="button"
          onClick={() => setSelectedSize("large")}
          className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide transition ${
            selectedSize === "large"
              ? "bg-[#ff6b00] text-white"
              : "border border-[#e3e2e2] bg-white text-[#5a4136] hover:bg-[#f5f3f3]"
          }`}
        >
          {largeLabel}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onAdd(currentItem)}
          className="inline-flex items-center justify-center rounded-full border border-[#ff6b00]/20 bg-[#ff6b00]/8 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#a04100] transition hover:bg-[#ff6b00]/15"
        >
          Add to Cart
        </button>
        <button
          type="button"
          onClick={() => onBuyNow(currentItem)}
          className="inline-flex items-center justify-center rounded-full bg-[#a04100] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white transition hover:opacity-95"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}

interface MenuItemData {
  id: string;
  name: string;
  description: string;
  price: number;
  highlight?: boolean;
}

const TEA_ITEMS: MenuItemData[] = [
  { id: "irani-chai-full", name: "Irani Chai (Full)", description: "Classic Hyderabadi brew", price: 20 },
  { id: "irani-chai-single", name: "Irani Chai (Single)", description: "Half portion", price: 15 },
  { id: "allam-bellam", name: "Allam Bellam", description: "Ginger & Jaggery Tea", price: 25 },
  { id: "allam-chai", name: "Allam Chai", description: "Spiced Ginger Brew", price: 20 },
  { id: "bellam-chai", name: "Bellam Chai", description: "Traditional Jaggery Tea", price: 20 },
  { id: "metro-special-chai", name: "Metro Special Chai", description: "Signature milk cardamom brew", price: 20, highlight: true },
];

const BAKERY_ITEMS: MenuItemData[] = [
  { id: "osmania-biscuits", name: "Osmania Biscuits", description: "Buttery classic tea-time biscuit", price: 5 },
  { id: "samosa-plate", name: "Samosa (Plate)", description: "Crispy plate of golden samosas", price: 20 },
  { id: "aloo-samosa", name: "Aloo Samosa", description: "Spiced potato stuffing", price: 20 },
  { id: "egg-puff", name: "Egg Puff", description: "Flaky pastry with spiced egg filling", price: 25 },
  { id: "curry-puff", name: "Curry Puff", description: "Spiced vegetable & potato stuffing", price: 25 },
  { id: "cream-bun", name: "Cream Bun", description: "Soft bun with sweet cream filling", price: 20 },
];

const SPECIAL_TEA_ITEMS: MenuItemData[] = [
  { id: "badam-tea", name: "Badam Tea", description: "Nutty & Flavorful Almond Tea", price: 25 },
  { id: "pista-badam", name: "Pista Badam", description: "Exotic Almond & Pistachio Blend", price: 25 },
  { id: "rose-milk", name: "Rose Milk", description: "Chilled rose flavored milk", price: 25 },
  { id: "coffee", name: "Coffee", description: "Freshly brewed filter coffee", price: 25 },
  { id: "boost", name: "Boost", description: "Malted energy drink", price: 25 },
  { id: "horlicks", name: "Horlicks", description: "Classic malted milk drink", price: 25 },
  { id: "masala-dikashan", name: "Masala Dikashan", description: "Dark spiced herbal infusion", price: 15 },
];

export default function CafeView({ shop, onBackToStreet }: CafeViewProps) {
  const { addToCart, openCart } = useCart();

  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % CAFE_CAROUSEL_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const [activeCategory, setActiveCategory] = useState("tea-items");

  const handleScrollToSection = (id: string) => {
    setActiveCategory(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const createCartItem = (item: {
    id: string;
    name: string;
    price: number;
    image: string;
  }): OrderableItem => ({
    ...item,
    shopId: shop.id,
    shopName: shop.name,
  });

  const handleBuyNow = (item: OrderableItem) => {
    addToCart(item);
    openCart();
  };

  const renderAddToCartButton = (item: OrderableItem, className = "mt-2") => (
    <div className={`${className} flex flex-wrap gap-2`}>
      <button
        type="button"
        onClick={() => addToCart(item)}
        className="inline-flex items-center justify-center rounded-full border border-[#ff6b00]/20 bg-[#ff6b00]/8 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#a04100] transition hover:bg-[#ff6b00]/15"
      >
        Add to Cart
      </button>
      <button
        type="button"
        onClick={() => handleBuyNow(item)}
        className="inline-flex items-center justify-center rounded-full bg-[#a04100] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white transition hover:opacity-95"
      >
        Buy Now
      </button>
    </div>
  );

  const renderMenuCard = (item: MenuItemData) => {
    const cartItem = createCartItem({
      id: `${shop.id}-${item.id}`,
      name: item.name,
      price: item.price,
      image: "",
    });

    return (
      <div
        key={item.id}
        className={`rounded-[20px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border transition-all active:scale-[0.98] ${
          item.highlight
            ? "bg-[#ff6b00]/5 border-[#ff6b00]/20"
            : "bg-white border-[#e3e2e2]/40"
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {item.highlight && (
              <Sparkles className="h-3.5 w-3.5 text-[#ff6b00] fill-[#ff6b00]" />
            )}
            <h4
              className={`font-headline font-bold text-sm leading-tight ${
                item.highlight ? "text-[#a04100] font-extrabold" : "text-[#1b1c1c]"
              }`}
            >
              {item.name}
            </h4>
          </div>
          <span className="text-xs font-extrabold text-[#ff6b00] whitespace-nowrap">
            ₹{item.price}
          </span>
        </div>
        <p className="text-xs text-[#5a4136]/70 mt-0.5 font-medium">{item.description}</p>
        {renderAddToCartButton(cartItem, "mt-2")}
      </div>
    );
  };

  return (
    <div id="cafe-view" className="min-h-screen bg-[#fbf9f9] text-[#1b1c1c] font-sans pb-16 selection:bg-[#ff6b00]/10 selection:text-[#a04100]">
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
        </div>
      </header>

      <main className="max-w-xl mx-auto">
        <section className="relative w-full overflow-hidden aspect-[4/3] md:aspect-[16/10] bg-[#e9e8e7]">
          <div
            className="flex transition-transform duration-500 ease-out h-full"
            style={{ transform: `translateX(-${currentIdx * 100}%)` }}
          >
            {CAFE_CAROUSEL_SLIDES.map((slide, sIdx) => (
              <div key={sIdx} className="w-full h-full flex-shrink-0 relative">
                <img
                  className="w-full h-full object-cover carousel-image"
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

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {CAFE_CAROUSEL_SLIDES.map((_, i) => (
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

        <div className="sticky top-16 z-40 bg-[#fbf9f9]/90 backdrop-blur-md py-4 overflow-x-auto scrollbar-none border-b border-[#e3e2e2]/30 shadow-sm">
          <div className="flex gap-2.5 px-5">
            {[
              { id: "tea-items", name: "Tea Items" },
              { id: "bakery-items", name: "Bakery Items" },
              { id: "special-teas", name: "Special Teas" },
              { id: "paan", name: "Sweet Paan" },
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

        <div className="px-5 py-7 flex flex-col gap-10">
          <section id="tea-items" className="scroll-mt-36">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Tea Items</h3>
              <div className="h-px flex-grow ml-4 bg-[#e3e2e2]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TEA_ITEMS.map(renderMenuCard)}
            </div>
          </section>

          <section id="bakery-items" className="scroll-mt-36">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Bakery Items</h3>
              <div className="h-px flex-grow ml-4 bg-[#e3e2e2]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BAKERY_ITEMS.map(renderMenuCard)}
            </div>
          </section>

          <section id="special-teas" className="scroll-mt-36">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Special Teas</h3>
              <div className="h-px flex-grow ml-4 bg-[#e3e2e2]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SPECIAL_TEA_ITEMS.map(renderMenuCard)}
            </div>
          </section>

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

                <div className="flex items-center justify-between pt-1">
                  <span className="text-white/40 text-[10px] font-bold uppercase tracking-wider">Best Seller</span>
                  <span className="text-white font-headline font-black text-sm">₹30</span>
                </div>

                {renderAddToCartButton(
                  createCartItem({
                    id: shop.id + "-sweet-paan",
                    name: "Sweet Paan",
                    price: 30,
                    image: "",
                  }),
                  "pt-1"
                )}
              </div>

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