"use client";

import { motion } from "framer-motion";

interface StoryModeButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
}

export default function StoryModeButton({ 
  href = "#", 
  onClick, 
  children 
}: StoryModeButtonProps) {
  const buttonContent = (
    <motion.div
      className="group relative px-2 py-1 sm:px-3 sm:py-2 md:px-4 md:py-2 rounded-full text-white font-roboto 
                 text-sm sm:text-base md:text-lg lg:text-xl 
                 bg-white/10 border-2 border-white/60 
                 shadow-lg transition-all duration-300 
                 hover:bg-white/20 cursor-pointer
                 flex items-center justify-center gap-2 sm:gap-3"
      whileHover="hover"
      initial="initial"
    >
      <span>{children}</span>
      
      {/* Arrow Icon */}
      <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-white rounded-full flex items-center justify-center">
        <motion.svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-black sm:w-3 sm:h-3 md:w-4 md:h-4"
          variants={{
            initial: { rotate: 45 },
            hover: { rotate: 0 }
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <path
            d="M5 12h14m-7-7l7 7-7 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </div>
    </motion.div>
  );

  if (onClick) {
    return (
      <button onClick={onClick} className="inline-block">
        {buttonContent}
      </button>
    );
  }

  return (
    <a href={href} className="inline-block">
      {buttonContent}
    </a>
  );
}
