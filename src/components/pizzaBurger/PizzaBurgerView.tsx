import React, { useEffect, useState } from "react";
import { ChevronLeft, Flame, Layers, Search, Utensils } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { useCart } from "../../context/CartContext";
import { OrderableItem } from "../../types/Types";


import { ShopInfo } from "../../data";
import {
  PIZZA_BURGER_CAROUSEL_SLIDES,
  PIZZA_ITEMS,
  BURGER_ITEMS,
  SANDWICH_ITEMS,
  PASTA_ITEMS,
} from "../../data/pizza";

interface PizzaBurgerViewProps {
  shop: ShopInfo;
  onBackToStreet: () => void;
}

type PizzaBurgerCategory = "pizzas" | "burgers" | "sandwiches" | "pasta";

export default function PizzaBurgerView({ shop, onBackToStreet }: PizzaBurgerViewProps) {
  const { addToCart, openCart } = useCart();

  const [pizzaBurgerCarouselIdx, setPizzaBurgerCarouselIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPizzaBurgerCarouselIdx((prev) => (prev + 1) % PIZZA_BURGER_CAROUSEL_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const [activePizzaBurgerCategory, setActivePizzaBurgerCategory] = useState<PizzaBurgerCategory>("pizzas");
  const [pizzaBurgerSearchQuery, setPizzaBurgerSearchQuery] = useState("");
  const [isPizzaBurgerSearchOpen, setIsPizzaBurgerSearchOpen] = useState(false);

  const handleScrollToPizzaBurgerSection = (id: PizzaBurgerCategory) => {
    setActivePizzaBurgerCategory(id);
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

  const filterFn = (item: any) => {
    if (!pizzaBurgerSearchQuery) return true;
    const query = pizzaBurgerSearchQuery.toLowerCase();
    return item.name.toLowerCase().includes(query) || (item.description && item.description.toLowerCase().includes(query));
  };

  const filteredPizzas = PIZZA_ITEMS.filter(filterFn);
  const filteredBurgers = BURGER_ITEMS.filter(filterFn);
  const filteredSandwiches = SANDWICH_ITEMS.filter(filterFn);
  const filteredPastas = PASTA_ITEMS.filter(filterFn);

  const hasAnyResults =
    filteredPizzas.length > 0 ||
    filteredBurgers.length > 0 ||
    filteredSandwiches.length > 0 ||
    filteredPastas.length > 0;

  return (
    <div id="pizza-burger-view" className="min-h-screen bg-[#fbf9f9] text-[#1b1c1c] font-sans pb-16 selection:bg-[#ff6b00]/10 selection:text-[#a04100] relative overflow-hidden">
      <div className="fixed top-20 right-[-5%] w-64 h-64 bg-[#a04100]/5 blur-[100px] rounded-full -z-10 pointer-events-none" />
      <div className="fixed bottom-20 left-[-5%] w-64 h-64 bg-[#ff6b00]/5 blur-[100px] rounded-full -z-10 pointer-events-none" />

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
                    className="w-full h-full object-cover carousel-image animate-fade-in"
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
                    <p className="text-white/80 text-xs mt-1 font-medium leading-relaxed">{slide.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="absolute bottom-4 right-4 z-20 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={() =>
                  setPizzaBurgerCarouselIdx(
                    (prev) => (prev - 1 + PIZZA_BURGER_CAROUSEL_SLIDES.length) % PIZZA_BURGER_CAROUSEL_SLIDES.length
                  )
                }
                className="w-8 h-8 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center text-[#a04100] shadow-sm hover:bg-white active:scale-90 transition-transform"
              >
                <ChevronLeft className="h-[18px] w-[18px] stroke-[2.5]" />
              </button>
              <button
                onClick={() => setPizzaBurgerCarouselIdx((prev) => (prev + 1) % PIZZA_BURGER_CAROUSEL_SLIDES.length)}
                className="w-8 h-8 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center text-[#a04100] shadow-sm hover:bg-white active:scale-90 transition-transform"
              >
                <ChevronLeft className="h-[18px] w-[18px] stroke-[2.5] rotate-180" />
              </button>
            </div>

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

        {!pizzaBurgerSearchQuery && (
          <div className="sticky top-16 z-40 bg-[#fbf9f9]/95 backdrop-blur-md py-3 overflow-x-auto scrollbar-none border-b border-[#e3e2e2]/40 -mx-5 px-5">
            <div className="flex gap-2.5">
              {[
                { id: "pizzas" as const, name: "Pizzas" },
                { id: "burgers" as const, name: "Burgers" },
                { id: "sandwiches" as const, name: "Sandwiches" },
                { id: "pasta" as const, name: "Pasta" },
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

        {pizzaBurgerSearchQuery && (
          <div className="text-xs text-[#8e7164] font-bold">Showing results for "{pizzaBurgerSearchQuery}"</div>
        )}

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

        <div className="space-y-12">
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
                    <div className="flex-grow min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-1">
                          <h4 className="font-headline font-bold text-[#1b1c1c] text-xs truncate group-hover:text-[#ff6b00] transition-colors">
                            {item.name}
                          </h4>
                        </div>
                        <p className="text-[10px] text-neutral-400 mt-1 line-clamp-2 leading-relaxed">{item.description}</p>
                        <div className="mt-2 text-[#ff6b00] font-headline font-extrabold text-sm">
                          ₹{item.price}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 mt-2">
                        <span className={`inline-block w-2 h-2 rounded-full ${item.isVeg ? "bg-emerald-500" : "bg-red-500"}`} />
                        <span className="text-[8px] uppercase tracking-wider font-extrabold text-neutral-400">{item.isVeg ? "Vegetarian" : "Non-Veg"}</span>
                      </div>
                      {renderAddToCartButton(
                        createCartItem({
                          id: `${shop.id}-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
                          name: item.name,
                          price: item.price,
                          image: "image" in item ? (item.image as string) : shop.bannerImage,
                        }),
                        "mt-3"
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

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
                    <div className="flex-grow min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-1">
                          <h4 className="font-headline font-bold text-[#1b1c1c] text-xs truncate group-hover:text-[#ff6b00] transition-colors">
                            {item.name}
                          </h4>
                        </div>
                        <p className="text-[10px] text-neutral-400 mt-1 line-clamp-2 leading-relaxed">{item.description}</p>
                        <div className="mt-2 text-[#ff6b00] font-headline font-extrabold text-sm">
                          ₹{item.price}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 mt-2">
                        <span className={`inline-block w-2 h-2 rounded-full ${item.isVeg ? "bg-emerald-500" : "bg-red-500"}`} />
                        <span className="text-[8px] uppercase tracking-wider font-extrabold text-neutral-400">{item.isVeg ? "Vegetarian" : "Non-Veg"}</span>
                      </div>
                      {renderAddToCartButton(
                        createCartItem({
                          id: `${shop.id}-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
                          name: item.name,
                          price: item.price,
                          image: "image" in item ? (item.image as string) : shop.bannerImage,
                        }),
                        "mt-3"
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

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
                    className="bg-white rounded-2xl p-4 shadow-xs border border-neutral-100 active:scale-[0.98] transition-transform group"
                  >
                    <div className="flex-grow min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-1">
                          <h4 className="font-headline font-bold text-[#1b1c1c] text-xs truncate group-hover:text-[#ff6b00] transition-colors">
                            {item.name}
                          </h4>
                        </div>
                        <p className="text-[10px] text-neutral-400 mt-1 line-clamp-2 leading-relaxed">{item.description}</p>
                        <div className="mt-2 text-[#ff6b00] font-headline font-extrabold text-sm">
                          ₹{item.price}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 mt-2">
                        <span className={`inline-block w-2 h-2 rounded-full ${item.isVeg ? "bg-emerald-500" : "bg-red-500"}`} />
                        <span className="text-[8px] uppercase tracking-wider font-extrabold text-neutral-400">{item.isVeg ? "Vegetarian" : "Non-Veg"}</span>
                      </div>
                      {renderAddToCartButton(
                        createCartItem({
                          id: `${shop.id}-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
                          name: item.name,
                          price: item.price,
                          image: "image" in item ? (item.image as string) : shop.bannerImage,
                        }),
                        "mt-3"
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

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
                    <div className="flex-grow min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-1">
                          <h4 className="font-headline font-bold text-[#1b1c1c] text-xs truncate group-hover:text-[#ff6b00] transition-colors">
                            {item.name}
                          </h4>
                        </div>
                        <p className="text-[10px] text-neutral-400 mt-1 line-clamp-2 leading-relaxed">{item.description}</p>
                        <div className="mt-2 text-[#ff6b00] font-headline font-extrabold text-sm">
                          ₹{item.price}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 mt-2">
                        <span className={`inline-block w-2 h-2 rounded-full ${item.isVeg ? "bg-emerald-500" : "bg-red-500"}`} />
                        <span className="text-[8px] uppercase tracking-wider font-extrabold text-neutral-400">{item.isVeg ? "Vegetarian" : "Non-Veg"}</span>
                      </div>
                      {renderAddToCartButton(
                        createCartItem({
                          id: `${shop.id}-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
                          name: item.name,
                          price: item.price,
                          image: "image" in item ? (item.image as string) : shop.bannerImage,
                        }),
                        "mt-3"
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <footer className="mt-16 text-center py-8">
          <div className="border-t border-neutral-200/50 pt-6 pb-4">
            <div className="flex items-center justify-center gap-2 text-[#ff6b00] mb-2">
              <span className="text-red-500">🍕</span>
              <span className="font-headline font-extrabold text-sm italic">Thank you for visiting! Have a great meal!</span>
              <span className="text-red-500">🍕</span>
            </div>
            <p className="text-[#8e7164] text-[10px] font-bold uppercase tracking-widest mt-1">Metro Street Food • Pizza &amp; Burger</p>
            <p className="text-neutral-400 text-[9px] mt-4 font-medium">© 2026 Metro Street Food. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}