import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  "assets/images/ilustrasi1.png",
  "assets/images/ilustrasi2.png",
];

const HeroCTA = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-screen w-full flex items-center overflow-hidden bg-white px-6 md:px-16 lg:px-24">
      {/* SISI KIRI: Teks & Button */}
      {/* md:text-left & items-center/start menjaga teks tetap rapi di semua ukuran */}
      <div className="z-20 w-full lg:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-[#272343] leading-tight mb-4 md:mb-6">
          WELCOME TO <br className="hidden md:block" /> PERPUS12
        </h1>

        <p className="text-gray-500 max-w-md mb-8 md:mb-10 text-base md:text-lg">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a href="/login" className="bg-[#FFD803] hover:bg-[#ffed4a] px-10 py-3 rounded-full border-2 border-[#272343] font-bold text-[#272343] transition-all active:scale-95 shadow-md">
            LOG IN
          </a>
          <a
            href="/register"
            className="bg-[#FFD803] hover:bg-[#ffed4a] px-10 py-3 rounded-full border-2 border-[#272343] font-bold text-[#272343] transition-all active:scale-95 shadow-md"
          >
            SIGN UP
          </a>
        </div>
      </div>

      {/* SISI KANAN & BACKGROUND MOBILE */}
      <div className="absolute right-0 top-0 h-full w-full md:w-3/4 flex justify-end items-center pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.img
            key={images[index]}
            src={images[index]}
            initial={{ opacity: 0, x: 20 }}
            animate={{
              opacity: window.innerWidth < 768 ? 0.3 : 1, // Opacity dikurangi di HP agar teks terbaca
              x: 0,
            }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="h-full w-full md:w-auto object-cover md:object-contain object-right"
            alt="Library background"
          />
        </AnimatePresence>
      </div>
    </div>
  );
};

export default HeroCTA;
