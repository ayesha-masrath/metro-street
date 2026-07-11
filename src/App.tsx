import React, { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart } from "lucide-react";

import { SHOPS } from "./data";
import ShopView from "./components/ShopView";
import MetroStreetOverview from "./components/MetroStreetOverview";
import { useCart } from "./CartContext";
import { getDetectedTable } from "./TableHelper";
import { DEFAULT_WHATSAPP_NUMBER } from "./WhatsAppHelper";

const CartDrawer = lazy(() => import("./components/CartDrawer"));
const ORDERING_SHOP_IDS = ["cafe", "icecream&shakes", "biryani", "pizza_burger"];
const OWNER_WHATSAPP_NUMBER = DEFAULT_WHATSAPP_NUMBER;

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("street");
  const [detectedTable, setDetectedTable] = useState<string>(() => getDetectedTable(window.location.search));
  const { cartCount, openCart, successMessage } = useCart();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shopParam = params.get("shop");
    if (shopParam && ORDERING_SHOP_IDS.includes(shopParam)) {
      setActiveTab(shopParam);
    }
    setDetectedTable(getDetectedTable(window.location.search));
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const shopParam = params.get("shop");
      setDetectedTable(getDetectedTable(window.location.search));
      setActiveTab(shopParam && ORDERING_SHOP_IDS.includes(shopParam) ? shopParam : "street");
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId);

    const url = new URL(window.location.href);
    if (ORDERING_SHOP_IDS.includes(tabId)) {
      url.searchParams.set("shop", tabId);
    } else {
      url.searchParams.delete("shop");
    }
    window.history.pushState({}, "", `${url.pathname}${url.search}`);
    setDetectedTable(getDetectedTable(url.search));
  };

  const ownerNumber = useMemo(() => OWNER_WHATSAPP_NUMBER, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5] font-sans flex flex-col justify-between">
      <div className="fixed left-1/2 top-3 z-[60] -translate-x-1/2 rounded-full border border-white/10 bg-black/70 px-3 py-1 text-[11px] font-bold tracking-wide text-white backdrop-blur-md">
        Table {detectedTable}
      </div>

      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="h-full"
          >
            {activeTab === "street" && (
              <MetroStreetOverview
                onSelectShop={handleSelectTab}
              />
            )}

            {ORDERING_SHOP_IDS.includes(activeTab) && (
              <ShopView
                shop={SHOPS[activeTab]}
                onBackToStreet={() => handleSelectTab("street")}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <button
        type="button"
        onClick={openCart}
        className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full bg-[#ff6b00] px-4 py-3 text-sm font-extrabold text-white shadow-xl transition hover:opacity-95"
      >
        <div className="relative">
          <ShoppingCart className="h-4 w-4" />
          {cartCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[10px] font-black text-[#a04100]">
              {cartCount}
            </span>
          )}
        </div>
        Cart
      </button>

      {successMessage && (
        <div className="fixed bottom-24 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-[#1b1c1c] px-4 py-2 text-xs font-bold text-white shadow-lg">
          {successMessage}
        </div>
      )}

      <Suspense fallback={null}>
        <CartDrawer detectedTable={detectedTable} ownerNumber={ownerNumber} />
      </Suspense>
    </div>
  );
}



