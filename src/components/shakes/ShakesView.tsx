import React, { useEffect, useState } from "react";
import { ChevronLeft, Sparkles, Utensils, Star, Award, ChevronRight, Flame, Layers, Search } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { useCart } from "../../context/CartContext";
import { OrderableItem } from "../../types/Types";

import { ShopInfo } from "../../data";
import { CAFE_CAROUSEL_SLIDES, getCafeImage } from "../../data/cafe";
import { FRUIT_INFUSIONS_DATA, MINT_REFRESHERS_DATA } from "../../data/mojitos";
import {
  BURGER_ITEMS,
  PASTA_ITEMS,
  PIZZA_BURGER_CAROUSEL_SLIDES,
  PIZZA_ITEMS,
  SANDWICH_ITEMS,
} from "../../data/pizza";
import {
  CLASSIC_MILKSHAKES,
  ICE_CREAM_CLASSIC,
  ICE_CREAM_PREMIUM,
  ICE_CREAM_TOPPINGS,
  SHAKES_CAROUSEL_SLIDES,
  SIGNATURE_PREMIUM_SHAKES,
  SPECIAL_CHOCO_SHAKES,
  PREMIUM_FRUIT_SHAKES,
  BROWNIE_ITEMS,
  BROWNIE_SHAKES,
} from "../../data/shakes";
import { CHOCO_LUST_WAFFLES_DATA, CLASSIC_WAFFLES_DATA } from "../../data/waffles";




import chaiImg from "../../images/cafe/chai.jpg";
import biscuitsImg from "../../images/cafe/biscuits.jpg";
import samosaImg from "../../images/cafe/somosa.jpg";
import milkshakeImg from "../../images/shakes/milkshake.jpg";

interface ShakesViewProps {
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
        <span className="text-[10px] font-bold uppercase tracking-wide text-[#8e7164]">Choose size</span>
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

interface SimpleOrderActionsProps {
  item: OrderableItem;
  onAdd: (item: OrderableItem) => void;
  onBuyNow: (item: OrderableItem) => void;
}

function SimpleOrderActions({ item, onAdd, onBuyNow }: SimpleOrderActionsProps) {
  return (
    <div className="flex flex-wrap gap-2 mt-2">
      <button
        type="button"
        onClick={() => onAdd(item)}
        className="inline-flex items-center justify-center rounded-full border border-[#ff6b00]/20 bg-[#ff6b00]/8 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#a04100] transition hover:bg-[#ff6b00]/15"
      >
        Add to Cart
      </button>
      <button
        type="button"
        onClick={() => onBuyNow(item)}
        className="inline-flex items-center justify-center rounded-full bg-[#a04100] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white transition hover:opacity-95"
      >
        Buy Now
      </button>
    </div>
  );
}

export default function ShakesView({ shop, onBackToStreet }: ShakesViewProps) {
  const { addToCart, openCart } = useCart();

  const [shakesCarouselIdx, setShakesCarouselIdx] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setShakesCarouselIdx((prev) => (prev + 1) % SHAKES_CAROUSEL_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const [activeShakesCategory, setActiveShakesCategory] = useState("shakes-ice-cream");

  const handleScrollToShakesSection = (id: string) => {
    setActiveShakesCategory(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const createCartItem = (item: { id: string; name: string; price: number; image: string }): OrderableItem => ({
    ...item,
    shopId: shop.id,
    shopName: shop.name,
  });

  const createCartItemNoImage = (item: { id: string; name: string; price: number }): OrderableItem => ({
    ...item,
    image: "",
    shopId: shop.id,
    shopName: shop.name,
  });


  const handleBuyNow = (item: OrderableItem) => {
    addToCart(item);
    openCart();
  };

  const renderSimpleItem = (
    item: { name: string; description?: string; price: number },
    idx: number,
    baseIdSuffix: string
  ) => {
    const cartItem = createCartItemNoImage({
      id: shop.id + "-" + item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + baseIdSuffix,
      name: item.name,
      price: item.price,
    });

    return (
      <div
        key={idx}
        className="flex flex-col group bg-white border border-neutral-100 p-3 rounded-2xl shadow-sm transition-all active:scale-[0.98]"
      >
        <div className="flex-grow min-w-0 flex flex-col justify-center gap-1">
          <span className="font-headline font-bold text-[#1b1c1c] text-sm group-hover:text-[#a04100] transition-colors">
            {item.name}
          </span>
          {item.description && (
            <span className="text-xs text-[#8e7164] leading-snug">{item.description}</span>
          )}
          <span className="font-headline font-extrabold text-xs text-[#ff6b00]">₹{item.price}</span>
        </div>
        <SimpleOrderActions item={cartItem} onAdd={addToCart} onBuyNow={handleBuyNow} />
      </div>
    );
  };

  return (
    <div
      id="shakes-view"
      className="min-h-screen bg-[#fbf9f9] text-[#1b1c1c] font-sans pb-16 selection:bg-[#ff6b00]/10 selection:text-[#a04100]"
    >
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

      <main className="max-w-xl mx-auto">
        <section className="relative w-full overflow-hidden aspect-[4/3] md:aspect-[16/10] bg-[#e9e8e7]">
          <div
            className="flex transition-transform duration-500 ease-out h-full"
            style={{ transform: `translateX(-${shakesCarouselIdx * 100}%)` }}
          >
            {SHAKES_CAROUSEL_SLIDES.map((slide, sIdx) => (
              <div key={sIdx} className="w-full h-full flex-shrink-0 relative group">
                <img
                  className="w-full h-full object-cover carousel-image transition-transform duration-700 ease-in-out group-hover:scale-105"
                  src={slide.image}
                  alt={slide.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex items-end p-5" />
                <div className="absolute bottom-5 left-5 right-5 text-white z-10 space-y-1">
                  <span className="inline-block px-2.5 py-1 bg-[#ff6b00] text-white text-[10px] font-bold uppercase tracking-wider rounded-lg mb-1.5 shadow-sm">
                    {slide.badge}
                  </span>
                  <h2 className="font-headline text-xl md:text-2xl font-black tracking-tight leading-tight drop-shadow-sm">{slide.title}</h2>
                </div>
              </div>
            ))}
          </div>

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

        <div className="sticky top-16 z-40 bg-[#fbf9f9]/90 backdrop-blur-md py-4 overflow-x-auto scrollbar-none border-b border-[#e3e2e2]/30 shadow-sm">
          <div className="flex gap-2.5 px-5">
            {[
              { id: "shakes-ice-cream", name: "Ice Cream" },
              { id: "shakes-milkshakes", name: "Milk Shakes" },
              { id: "shakes-brownies", name: "Brownies" },
              { id: "shakes-waffles", name: "Waffles" },
              { id: "shakes-mojitos", name: "Mojitos" },
            ].map((tab) => {
              const isActive = activeShakesCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleScrollToShakesSection(tab.id)}
                  className={`whitespace-nowrap px-4 py-2.5 rounded-xl font-headline text-xs font-extrabold tracking-wide transition-all duration-200 active:scale-95 relative ${
                    isActive ? "text-[#ff6b00]" : "text-[#5a4136]/80 hover:text-[#ff6b00]"
                  }`}
                >
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="px-5 py-7 flex flex-col gap-10">
          <section id="shakes-ice-cream" className="scroll-mt-36 space-y-6">
            <div className="flex items-center justify-between border-b border-[#e3e2e2] pb-2">
              <div className="flex items-center gap-2">
                <div className="h-6 w-1 bg-[#ff6b00] rounded-full" />
                <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Ice Cream Scoops</h3>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center bg-[#f5f3f3] px-4 py-2 rounded-xl">
                <span className="font-headline font-bold text-xs text-[#8e7164]">Classic Scoops Selection</span>
                <span className="font-headline font-extrabold text-xs text-[#ff6b00]">Regular ₹40 | Large ₹80</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ICE_CREAM_CLASSIC.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 group bg-white border border-neutral-100 p-2.5 rounded-2xl shadow-sm transition-all active:scale-[0.98]"
                  >
                    <div className="flex-grow min-w-0 flex flex-col justify-center">
                      <span className="font-headline font-bold text-[#1b1c1c] text-sm group-hover:text-[#a04100] transition-colors truncate block">{item.name}</span>
                      <SizedOrderActions
                        baseId={shop.id + "-" + item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-classic-scoop"}
                        name={item.name}
                        image={""}
                        regularPrice={40}
                        largePrice={80}
                        regularLabel="Regular"
                        largeLabel="Large"
                        buildItem={createCartItemNoImage}
                        onAdd={addToCart}
                        onBuyNow={handleBuyNow}
                      />
                    </div>
                  </div>
                ))}

              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center bg-[#f5f3f3] px-4 py-2 rounded-xl">
                <span className="font-headline font-bold text-xs text-[#8e7164]">Premium Scoops Selection</span>
                <span className="font-headline font-extrabold text-xs text-[#ff6b00]">Regular ₹50 | Large ₹100</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ICE_CREAM_PREMIUM.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 group bg-white border border-neutral-100 p-2.5 rounded-2xl shadow-sm transition-all active:scale-[0.98]"
                  >
                    <div className="flex-grow min-w-0 flex flex-col justify-center">
                      <span className="font-headline font-bold text-[#1b1c1c] text-sm group-hover:text-[#a04100] transition-colors truncate block">{item.name}</span>
                      <SizedOrderActions
                        baseId={shop.id + "-" + item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-premium-scoop"}
                        name={item.name}
                        image={""}
                        regularPrice={50}
                        largePrice={100}
                        regularLabel="Regular"
                        largeLabel="Large"
                        buildItem={createCartItemNoImage}
                        onAdd={addToCart}
                        onBuyNow={handleBuyNow}
                      />
                    </div>
                  </div>
                ))}

              </div>
            </div>

            <div className="bg-amber-50/30 border border-amber-200/50 rounded-2xl p-4 mt-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-headline font-bold text-xs text-amber-800 flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-amber-600" /> Extra Toppings
                </span>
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

          <section id="shakes-milkshakes" className="scroll-mt-36 space-y-6">

            <div className="flex items-center justify-between border-b border-[#e3e2e2] pb-2">
              <div className="flex items-center gap-2">
                <div className="h-6 w-1 bg-[#ff6b00] rounded-full" />
                <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Milk Shakes</h3>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center bg-[#f5f3f3] px-4 py-2 rounded-xl">
                <span className="font-headline font-bold text-xs text-[#8e7164]">Classic Milkshakes</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {CLASSIC_MILKSHAKES.map((item, idx) => renderSimpleItem(item, idx, "classic-milkshake"))}
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center bg-[#f5f3f3] px-4 py-2 rounded-xl">
                <span className="font-headline font-bold text-xs text-[#8e7164]">Signature Premium Shakes</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SIGNATURE_PREMIUM_SHAKES.map((item, idx) => renderSimpleItem(item, idx, "premium-shake"))}
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center bg-[#f5f3f3] px-4 py-2 rounded-xl">
                <span className="font-headline font-bold text-xs text-[#8e7164]">Special Choco Shakes</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SPECIAL_CHOCO_SHAKES.map((item, idx) => renderSimpleItem(item, idx, "choco-shake"))}
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center bg-[#f5f3f3] px-4 py-2 rounded-xl">
                <span className="font-headline font-bold text-xs text-[#8e7164]">Premium Fruit Shakes</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PREMIUM_FRUIT_SHAKES.map((item, idx) => renderSimpleItem(item, idx, "fruit-shake"))}
              </div>
            </div>
          </section>

          <section id="shakes-waffles" className="scroll-mt-36 space-y-6">
            <div className="flex items-center justify-between border-b border-[#e3e2e2] pb-2">
              <div className="flex items-center gap-2">
                <div className="h-6 w-1 bg-[#ff6b00] rounded-full" />
                <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Waffles</h3>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center bg-[#f5f3f3] px-4 py-2 rounded-xl">
                <span className="font-headline font-bold text-xs text-[#8e7164]">Classic Waffles</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {CLASSIC_WAFFLES_DATA.map((item, idx) => renderSimpleItem(item, idx, "classic-waffle"))}
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center bg-[#f5f3f3] px-4 py-2 rounded-xl">
                <span className="font-headline font-bold text-xs text-[#8e7164]">Choco Lust Waffles</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {CHOCO_LUST_WAFFLES_DATA.map((item, idx) => renderSimpleItem(item, idx, "choco-lust-waffle"))}
              </div>
            </div>
          </section>

          <section id="shakes-mojitos" className="scroll-mt-36 space-y-6">
            <div className="flex items-center justify-between border-b border-[#e3e2e2] pb-2">
              <div className="flex items-center gap-2">
                <div className="h-6 w-1 bg-[#ff6b00] rounded-full" />
                <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Mojitos</h3>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center bg-[#f5f3f3] px-4 py-2 rounded-xl">
                <span className="font-headline font-bold text-xs text-[#8e7164]">Fruit Infusions</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FRUIT_INFUSIONS_DATA.map((item, idx) => renderSimpleItem(item, idx, "fruit-infusion"))}
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center bg-[#f5f3f3] px-4 py-2 rounded-xl">
                <span className="font-headline font-bold text-xs text-[#8e7164]">Mint Refreshers</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MINT_REFRESHERS_DATA.map((item, idx) => renderSimpleItem(item, idx, "mint-refresher"))}
              </div>
            </div>
          </section>

          <section id="shakes-brownies" className="scroll-mt-36 space-y-6">
            <div className="flex items-center justify-between border-b border-[#e3e2e2] pb-2">
              <div className="flex items-center gap-2">
                <div className="h-6 w-1 bg-[#ff6b00] rounded-full" />
                <h3 className="font-headline text-lg font-black text-[#a04100] tracking-tight">Brownies</h3>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center bg-[#f5f3f3] px-4 py-2 rounded-xl">
                <span className="font-headline font-bold text-xs text-[#8e7164]">Classic Brownies</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {BROWNIE_ITEMS.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col group bg-white border border-neutral-100 p-3 rounded-2xl shadow-sm transition-all active:scale-[0.98]"
                  >
                    <div className="flex-grow min-w-0 flex flex-col justify-center gap-1">
                      <span className="font-headline font-bold text-[#1b1c1c] text-sm group-hover:text-[#a04100] transition-colors">
                        {item.name}
                      </span>
                      {item.description && (
                        <span className="text-xs text-[#8e7164] leading-snug">{item.description}</span>
                      )}
                      <span className="font-headline font-extrabold text-xs text-[#ff6b00]">₹{item.price}</span>
                    </div>

                    <SimpleOrderActions
                      item={createCartItemNoImage({
                        id:
                          shop.id +
                          "-" +
                          item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") +
                          "-brownie",
                        name: item.name,
                        price: item.price,
                      })}
                      onAdd={addToCart}
                      onBuyNow={handleBuyNow}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center bg-[#f5f3f3] px-4 py-2 rounded-xl">
                <span className="font-headline font-bold text-xs text-[#8e7164]">Brownie Shakes</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {BROWNIE_SHAKES.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col group bg-white border border-neutral-100 p-3 rounded-2xl shadow-sm transition-all active:scale-[0.98]"
                  >
                    <div className="flex-grow min-w-0 flex flex-col justify-center gap-1">
                      <span className="font-headline font-bold text-[#1b1c1c] text-sm group-hover:text-[#a04100] transition-colors">
                        {item.name}
                      </span>
                      {item.description && (
                        <span className="text-xs text-[#8e7164] leading-snug">{item.description}</span>
                      )}
                      <span className="font-headline font-extrabold text-xs text-[#1b1c1c]">
                        Milk Shake – ₹{item.milkShakePrice}
                      </span>
                      <span className="font-headline font-extrabold text-xs text-[#1b1c1c]">
                        Thick Shake – ₹{item.thickShakePrice}
                      </span>
                    </div>

                    <div className="mt-2 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wide text-[#8e7164]">Choose size</span>
                        <button
                          type="button"
                          onClick={() => {}}
                          className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide transition bg-[#ff6b00] text-white`}
                          style={{ display: "none" }}
                        >
                          Milk Shake
                        </button>
                      </div>
                    </div>

                    <SizedOrderActions
                      baseId={
                        shop.id +
                        "-" +
                        item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") +
                        "-brownie-shake"
                      }
                      name={item.name}
                      image={""}
                      regularPrice={200}
                      largePrice={240}
                      regularLabel="Milk Shake"
                      largeLabel="Thick Shake"
                      buildItem={({ id, name, price }: { id: string; name: string; price: number; image: string }) =>
                        createCartItemNoImage({ id, name, price })}
                      onAdd={addToCart}
                      onBuyNow={handleBuyNow}
                    />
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