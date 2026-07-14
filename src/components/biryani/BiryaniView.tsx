import React, { useEffect, useState } from "react";
import { ChevronLeft, Sparkles, Star, Utensils } from "lucide-react";

import { useCart } from "../../context/CartContext";
import { OrderableItem } from "../../types/Types";

import { ShopInfo } from "../../data";
import {
  BIRYANI_CAROUSEL_SLIDES,
  CHICKEN_SPECIALTIES_ITEMS,
  CHINESE_RICE_ITEMS,
  CHINESE_STARTER_ITEMS,
  OTHER_BIRYANI_ITEMS,
} from "../../data/biryani";

interface BiryaniViewProps {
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

export default function BiryaniView({ shop, onBackToStreet }: BiryaniViewProps) {
  const { addToCart, openCart } = useCart();

  const [biryaniCarouselIdx, setBiryaniCarouselIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBiryaniCarouselIdx((prev) => (prev + 1) % BIRYANI_CAROUSEL_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const [activeBiryaniCategory, setActiveBiryaniCategory] = useState("chicken-specialties");

  const handleScrollToBiryaniSection = (id: string) => {
    setActiveBiryaniCategory(id);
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

  return (
    <div id="biryani-view" className="min-h-screen bg-[#fbf9f9] text-[#1b1c1c] font-sans pb-16 selection:bg-[#ff6b00]/10 selection:text-[#a04100] relative overflow-hidden">
      <div className="fixed top-20 right-[-5%] w-64 h-64 bg-[#a04100]/5 blur-[100px] rounded-full -z-10 pointer-events-none" />
      <div className="fixed bottom-20 left-[-5%] w-64 h-64 bg-[#ff6b00]/5 blur-[100px] rounded-full -z-10 pointer-events-none" />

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
        <section className="relative w-full aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-2xl shadow-sm bg-[#e9e8e7] group">
          <div
            className="flex h-full transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${biryaniCarouselIdx * 100}%)` }}
          >
            {BIRYANI_CAROUSEL_SLIDES.map((slide, sIdx) => (
              <div key={sIdx} className="w-full h-full flex-shrink-0 relative">
                <img
                  alt={slide.title}
                  className="w-full h-full object-cover carousel-image animate-fade-in"
                  src={slide.image}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-5" />
                <div className="absolute bottom-5 left-5 right-5 text-white z-10">
                  <span className="bg-[#ff6b00] text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider w-fit mb-2 inline-block">
                    {slide.badge}
                  </span>
                  <h2 className="text-white font-headline text-xl md:text-2xl font-black leading-tight drop-shadow-sm">{slide.title}</h2>
                  <p className="text-white/80 text-xs mt-1 font-medium leading-relaxed">{slide.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute bottom-4 right-4 z-20 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={() =>
                setBiryaniCarouselIdx(
                  (prev) => (prev - 1 + BIRYANI_CAROUSEL_SLIDES.length) % BIRYANI_CAROUSEL_SLIDES.length
                )
              }
              className="w-8 h-8 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center text-[#a04100] shadow-sm hover:bg-white active:scale-90 transition-transform"
            >
              <ChevronLeft className="h-[18px] w-[18px] stroke-[2.5]" />
            </button>
            <button
              onClick={() => setBiryaniCarouselIdx((prev) => (prev + 1) % BIRYANI_CAROUSEL_SLIDES.length)}
              className="w-8 h-8 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center text-[#a04100] shadow-sm hover:bg-white active:scale-90 transition-transform"
            >
              <span className="sr-only">Next</span>
              <svg width="18" height="18" viewBox="0 0 24 24" className="stroke-[2.5]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>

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

        <div className="sticky top-16 z-40 bg-[#fbf9f9]/95 backdrop-blur-md py-3 overflow-x-auto scrollbar-none border-b border-[#e3e2e2]/40 -mx-5 px-5">
          <div className="flex gap-2.5">
            {[
              { id: "chicken-specialties", name: "Chicken Dum" },
              { id: "other-biryanis", name: "Mutton Biryani" },
              { id: "chinese-starters", name: "Chinese & Starters" },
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

        <section id="chicken-specialties" className="scroll-mt-32 space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-1 h-6 bg-[#ff6b00] rounded-full" />
            <h3 className="font-headline text-lg font-black text-[#1b1c1c] tracking-tight">Chicken Specialties</h3>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-5 space-y-5">
            {CHICKEN_SPECIALTIES_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="group cursor-pointer pb-4 border-b border-neutral-50 last:border-0 last:pb-0"
              >
                <div className="flex items-end justify-between w-full">
                  <span className="font-headline font-extrabold text-[#1b1c1c] text-sm group-hover:text-[#a04100] transition-colors truncate pr-2">
                    {item.name}
                  </span>
                  <div className="flex-grow border-b border-dotted border-neutral-100 mx-2.5 mb-1 group-hover:border-[#a04100]/30 transition-colors" />
                  <span className="font-headline font-black text-[#a04100] text-sm flex-shrink-0">₹{item.price}</span>
                </div>
                <p className="text-[11px] text-neutral-500 mt-1 line-clamp-2">{item.description}</p>
                {renderAddToCartButton(
                  createCartItem({
                    id: `${shop.id}-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
                    name: item.name,
                    price: item.price,
                    image: item.image,
                  }),
                  "mt-3"
                )}
              </div>
            ))}
          </div>
        </section>

        <section id="other-biryanis" className="scroll-mt-32 space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-1 h-6 bg-[#ff6b00] rounded-full" />
            <h3 className="font-headline text-lg font-black text-[#1b1c1c] tracking-tight">Other Biryanis &amp; Veg</h3>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-5 space-y-5">
            {OTHER_BIRYANI_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="group cursor-pointer pb-4 border-b border-neutral-50 last:border-0 last:pb-0"
              >
                <div className="flex items-end justify-between w-full">
                  <span className="font-headline font-extrabold text-[#1b1c1c] text-sm group-hover:text-[#a04100] transition-colors truncate pr-2">
                    {item.name}
                  </span>
                  <div className="flex-grow border-b border-dotted border-neutral-100 mx-2.5 mb-1 group-hover:border-[#a04100]/30 transition-colors" />
                  <span className="font-headline font-black text-[#a04100] text-sm flex-shrink-0">₹{item.price}</span>
                </div>
                <p className="text-[11px] text-neutral-500 mt-1 line-clamp-2">{item.description}</p>
                {renderAddToCartButton(
                  createCartItem({
                    id: `${shop.id}-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
                    name: item.name,
                    price: item.price,
                    image: item.image,
                  }),
                  "mt-3"
                )}
              </div>
            ))}
          </div>
        </section>

        <section id="chinese-starters" className="scroll-mt-32 space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-1 h-6 bg-[#ff6b00] rounded-full" />
            <h3 className="font-headline text-lg font-black text-[#1b1c1c] tracking-tight">Chinese &amp; Starters</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-5 space-y-4">
              <span className="text-[10px] font-black uppercase tracking-wider text-[#8e7164] block border-b border-neutral-100 pb-2">
                Rice &amp; Noodles
              </span>
              <div className="space-y-4">
                {CHINESE_RICE_ITEMS.map((item, idx) => (
                  <div key={idx} className="group cursor-pointer">
                    <div className="flex items-end justify-between w-full">
                      <span className="font-headline font-bold text-[#1b1c1c] text-xs group-hover:text-[#a04100] transition-colors truncate">
                        {item.name}
                      </span>
                      <div className="flex-grow border-b border-dotted border-neutral-100 mx-1.5 mb-1 group-hover:border-[#a04100]/30 transition-colors" />
                      <span className="font-headline font-extrabold text-[#a04100] text-xs flex-shrink-0">₹{item.price}</span>
                    </div>
                    <p className="text-[10px] text-neutral-400 mt-0.5 line-clamp-1">{item.description}</p>
                    {renderAddToCartButton(
                      createCartItem({
                        id: `${shop.id}-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
                        name: item.name,
                        price: item.price,
                        image: item.image,
                      }),
                      "mt-2"
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-5 space-y-4">
              <span className="text-[10px] font-black uppercase tracking-wider text-[#8e7164] block border-b border-neutral-100 pb-2">
                Appetizers &amp; Starters
              </span>
              <div className="space-y-4">
                {CHINESE_STARTER_ITEMS.map((item, idx) => (
                  <div key={idx} className="group cursor-pointer">
                    <div className="flex items-end justify-between w-full">
                      <span className="font-headline font-bold text-[#1b1c1c] text-xs group-hover:text-[#a04100] transition-colors truncate">
                        {item.name}
                      </span>
                      <div className="flex-grow border-b border-dotted border-neutral-100 mx-1.5 mb-1 group-hover:border-[#a04100]/30 transition-colors" />
                      <span className="font-headline font-extrabold text-[#a04100] text-xs flex-shrink-0">₹{item.price}</span>
                    </div>
                    <p className="text-[10px] text-neutral-400 mt-0.5 line-clamp-1">{item.description}</p>
                    {renderAddToCartButton(
                      createCartItem({
                        id: `${shop.id}-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
                        name: item.name,
                        price: item.price,
                        image: item.image,
                      }),
                      "mt-2"
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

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
            <p className="text-neutral-400 text-[10px] mt-6 font-medium">ï¿½ 2026 Metro Street Food. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}