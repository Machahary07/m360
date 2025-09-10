"use client";

import { useEffect } from "react";
import gsap from "gsap";

interface PageLoaderProps {
  onComplete?: () => void;
}

const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      },
    });

    // First sentence (2 lines, word by word) with top and right shapes
    tl.to(".loader-top", { width: "100%", duration: 4, ease: "none" })
      .fromTo(
        ".line-1 .word",
        { opacity: 0, y: 10, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.2, ease: "power2.out" },
        "-=3.8"
      )
      .to(".loader-right", { height: "100%", duration: 4, ease: "none" }, "-=3")
      .fromTo(
        ".line-2 .word",
        { opacity: 0, y: 10, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.2, ease: "power2.out" },
        "-=3.8"
      );

    // Second sentence (3 lines, word by word) with bottom and left shapes
    tl.to(".loader-bottom", { width: "100%", duration: 1.6, ease: "power2.inOut" }, "+=0.8")
      .fromTo(
        ".line-3 .word",
        { opacity: 0, y: 10, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.25, ease: "power2.out" },
        "-=1.4"
      )
      .to(".loader-left", { height: "100%", duration: 1.6, ease: "power2.inOut" }, "-=1.2")
      .fromTo(
        ".line-4 .word",
        { opacity: 0, y: 10, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.25, ease: "power2.out" },
        "-=1.4"
      )
      .fromTo(
        ".line-5 .word",
        { opacity: 0, y: 10, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.25, ease: "power2.out" },
        "-=1.2"
      );

    // Fade out whole loader
    tl.to(".page-loader", { opacity: 0, duration: 1.2, ease: "power2.inOut" }, "+=1");
  }, [onComplete]);

  // Helper to split line into words wrapped in spans
  const renderWords = (text: string) =>
    text.split(" ").map((word, i) => (
      <span key={i} className="word inline-block mx-1">
        {word}
      </span>
    ));

  return (
    <div
      className="page-loader fixed inset-0 bg-black flex items-center justify-center z-50 overflow-hidden"
    >
      {/* SVG background */}
      <div className="absolute inset-0 z-10 loader-bg" aria-hidden />

      {/* Texts */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-20 text-center text-white font-tangerine">
        <div className="line-1 text-[28px] sm:text-[32px] md:text-[36px] lg:text-[38px] xl:text-[46px]">{renderWords("Get ready")}</div>
        <div className="line-2 text-[28px] sm:text-[32px] md:text-[36px] lg:text-[38px] xl:text-[46px]">{renderWords("for the experience…")}</div>
        <div className="line-3 text-[28px] sm:text-[32px] md:text-[36px] lg:text-[38px] xl:text-[46px]">{renderWords("Journey")}</div>
        <div className="line-4 text-[28px] sm:text-[32px] md:text-[36px] lg:text-[38px] xl:text-[46px]">{renderWords("to the heart of Sikkim")}</div>
        <div className="line-5 text-[28px] sm:text-[32px] md:text-[36px] lg:text-[38px] xl:text-[46px]">{renderWords("begins now…")}</div>
      </div>

      {/* Loader shapes */}
      <div className="absolute inset-0 z-0">
        <div className="loader-top absolute top-0 left-0 h-1/4 bg-white w-0" />
        <div className="loader-right absolute top-0 right-0 w-1/2 bg-white h-0" />
        <div className="loader-bottom absolute bottom-0 right-0 h-1/4 bg-white w-0" />
        <div className="loader-left absolute bottom-0 left-0 w-1/2 bg-white h-0" />
      </div>
    </div>
  );
};

export default PageLoader;