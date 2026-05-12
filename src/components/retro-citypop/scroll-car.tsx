"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

export function ScrollCar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const lastScrollRef = useRef(0);

  useEffect(() => {
    let rafId = 0;

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? scrollTop / docHeight : 0;
        setScrollProgress(progress);
        lastScrollRef.current = scrollTop;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Car moves from 10% to 85% of viewport width
  const carLeft = 10 + scrollProgress * 75;

  return (
    <div
      className="fixed bottom-[22px] z-30 pointer-events-none"
      style={{
        left: `${carLeft}%`,
        transform: "translateX(-50%)",
        transition: "left 0.1s ease-out",
      }}
    >
      <div className="rc-car-bounce">
        <Image
          src="portfolio/citypop/car"
          alt=""
          width={180}
          height={47}
          className="drop-shadow-lg"
          priority
        />
      </div>
    </div>
  );
}
