"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import StoryModeButton from "@/components/StoryModeButton";

// Preload image helper
const preloadImage = (src: string) =>
  new Promise<void>((resolve, reject) => {
    const img = new window.Image();
    img.src = src;
    img.onload = () => resolve();
    img.onerror = () => reject();
  });

export default function Home() {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    preloadImage("/images/home.webp")
      .then(() => setImageLoaded(true))
      .catch(() => setImageLoaded(true));
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden pt-16">
      {/* Background Image */}
      <Image
        src="/images/home.webp"
        alt="Monastery360 background"
        fill
        className={`object-cover object-center -z-10 transition-opacity duration-1000 ${
          imageLoaded ? "opacity-100" : "opacity-0"
        }`}
        priority
        onLoadingComplete={() => setImageLoaded(true)}
      />
      

      {/* Main Content */}
      <AnimatePresence mode="wait">
        {imageLoaded && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center text-center min-h-screen px-6 sm:px-12"
          >
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="font-tangerine text-white text-7xl sm:text-8xl md:text-9xl drop-shadow-lg"
            >
              Welcome to Monastery360
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mt-4 max-w-2xl text-lg sm:text-xl md:text-2xl font-roboto text-gray-200"
            >
              Explore the hidden stories, sacred paths, and spiritual energy of
              Sikkim&apos;s monasteries.
            </motion.p>

            {/* Single Button */}
            <div className="mt-10">
              <StoryModeButton href="#">
                Enter Story Mode
              </StoryModeButton>
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Footer */}
      {imageLoaded && (
        <footer className="fixed bottom-4 w-full text-center text-sm text-gray-300">
          <p className="flex items-center justify-center gap-2">
            <span className="text-white/80">Created by WeByte</span>
          </p>
        </footer>
      )}

      {/* Chatbot */}
      {imageLoaded && (
        <button className="fixed bottom-6 left-6 p-3 rounded-full bg-white/20 backdrop-blur-lg border border-white/30 hover:bg-white/30 transition">
          <MessageCircle className="w-6 h-6 text-white" />
        </button>
      )}
    </div>
  );
}
