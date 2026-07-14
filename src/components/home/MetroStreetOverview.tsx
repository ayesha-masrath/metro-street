import React, { useState} from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, Utensils } from "lucide-react";
import bgimage from "../../images/home/bgimage.jpg";

interface MetroStreetOverviewProps {
  onSelectShop: (shopId: string) => void;
}

const HUB_BACKGROUNDS = [bgimage];

export default function MetroStreetOverview({
  onSelectShop
}: MetroStreetOverviewProps) {
  const [bgIndex, setBgIndex] = useState(0);

  return (
    <div className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-center py-12 px-4 bg-black">
      {/* Immersive Background Images Carousel with Slow Fades */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={bgIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.38 }} // Slightly dim to make foreground text extremely readable
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${HUB_BACKGROUNDS[bgIndex]})` }}
          />
        </AnimatePresence>
        {/* Extra Vignette & Ambient Radial Light Blur */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/45 to-black/90 z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C5A059]/5 rounded-full blur-[120px] pointer-events-none z-10" />
      </div>

      {/* Content wrapper */}
      <div className="relative z-20 w-full max-w-xl mx-auto flex flex-col items-center justify-center text-center space-y-7 select-none">
        
        {/* Floating Pills Tab Grid as shown in reference */}
        <div className="w-full max-w-md mx-auto space-y-3">
          {/* Row 1: Home & Cafe */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onSelectShop("street")}
              className="py-3 px-5 rounded-xl border border-white/15 bg-white/5 backdrop-blur-md text-xs font-bold text-white tracking-wide hover:bg-[#C5A059]/15 hover:border-[#C5A059] active:scale-[0.98] transition duration-300"
            >
              Home
            </button>
            <button
              onClick={() => onSelectShop("cafe")}
              className="py-3 px-5 rounded-xl border border-white/15 bg-white/5 backdrop-blur-md text-xs font-bold text-white tracking-wide hover:bg-[#C5A059]/15 hover:border-[#C5A059] active:scale-[0.98] transition duration-300"
            >
              Cafe
            </button>
          </div>

          {/* Row 2: Ice Creams & Shakes & Biryani */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onSelectShop("icecream&shakes")}
              className="py-3 px-5 rounded-xl border border-white/15 bg-white/5 backdrop-blur-md text-xs font-bold text-white tracking-wide hover:bg-[#C5A059]/15 hover:border-[#C5A059] active:scale-[0.98] transition duration-300"
            >
              Ice Creams & Shakes
            </button>
            <button
              onClick={() => onSelectShop("biryani")}
              className="py-3 px-5 rounded-xl border border-white/15 bg-white/5 backdrop-blur-md text-xs font-bold text-white tracking-wide hover:bg-[#C5A059]/15 hover:border-[#C5A059] active:scale-[0.98] transition duration-300"
            >
              Biryani
            </button>
          </div>

          {/* Row 3: Pizza & Burger Centered */}
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              onClick={() => onSelectShop("pizza_burger")}
              className="w-full sm:w-[calc(50%-6px)] py-3 px-5 rounded-xl border border-white/15 bg-white/5 backdrop-blur-md text-xs font-bold text-white tracking-wide hover:bg-[#C5A059]/15 hover:border-[#C5A059] active:scale-[0.98] transition duration-300"
            >
              Pizza & Burger
            </button>
          </div>
        </div>

        {/* Orange Utensils Icon inside a custom glass rounded box */}
        <div className="my-1">
          <div className="p-4.5 rounded-[22px] border border-white/10 bg-white/5 backdrop-blur-md inline-flex items-center justify-center shadow-lg">
            <Utensils className="h-8 w-8 text-[#FF6B00] transform -rotate-[15deg]" />
          </div>
        </div>

        {/* Branding & Subtitles */}
        <div className="space-y-1.5">
          <h1 className="font-sans font-black text-3xl md:text-[38px] text-white tracking-tight leading-none drop-shadow-md">
            Metro Street Food
          </h1>
          <p className="tracking-[0.25em] text-[10px] text-neutral-400 font-extrabold uppercase">
            Urban Culinary Hub
          </p>
        </div>

        {/* Badge Pill */}
        <div className="inline-flex items-center space-x-1.5 rounded-full bg-white/5 border border-white/10 px-4.5 py-1.5 text-[10px] text-neutral-300 font-bold shadow backdrop-blur-sm">
          <Award className="h-3.5 w-3.5 text-[#FF6B00]" />
          <span>Premium Culinary Standards</span>
        </div>

        {/* Progress Bar & Sub-labels */}
        <div className="w-64 mx-auto space-y-2 pt-1">
          {/* Horizontal vibrant orange line */}
          <div className="h-[3px] bg-[#FF6B00] rounded-full w-full" />
          <div className="flex items-center justify-between text-[10px] text-neutral-400 font-extrabold px-0.5 tracking-wider uppercase">
            <span>Welcome to the Hub</span>
            <span className="text-[#FF6B00] font-black">100%</span>
          </div>
        </div>

      </div>
    </div>
  );
}


