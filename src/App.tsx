import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MapPin 
} from "lucide-react";

import { SHOPS } from "./data";
import ShopView from "./components/ShopView";
import MetroStreetOverview from "./components/MetroStreetOverview";
import CricketArenaBooking from "./components/CricketArenaBooking";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("street"); // 'street', 'cafe', 'icecream&shakes', 'biryani', 'pizza_burger', 'cricket'

  // Handle URL deep links on load (e.g. ?shop=cafe)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shopParam = params.get("shop");
    if (shopParam && ["cafe", "icecream&shakes", "biryani", "pizza_burger", "cricket"].includes(shopParam)) {
      setActiveTab(shopParam);
    }
  }, []);

  // Update URL query parameters on tab change (enabling shareable shop links)
  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId);
    
    const baseUrl = window.location.origin + window.location.pathname;
    if (["cafe", "icecream&shakes", "biryani", "pizza_burger", "cricket"].includes(tabId)) {
      window.history.pushState({}, "", `${baseUrl}?shop=${tabId}`);
    } else {
      window.history.pushState({}, "", baseUrl);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5] font-sans flex flex-col justify-between">
      
      {/* Main Body Content stage */}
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

            {activeTab === "cricket" && (
              <CricketArenaBooking
                onBack={() => handleSelectTab("street")}
              />
            )}

            {["cafe", "icecream&shakes", "biryani", "pizza_burger"].includes(activeTab) && (
              <ShopView
                shop={SHOPS[activeTab]}
                onBackToStreet={() => handleSelectTab("street")}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

    </div>
  );
}
