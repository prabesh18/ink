"use client";

import { useEffect, useRef, useState } from "react";

type TeamMember = {
  name: string;
  role: string;
  image: string;
};

export default function TeamCarousel({ members }: { members: TeamMember[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoplayRef = useRef<number | null>(null);
  const pausedRef = useRef(false);
  const autoplayMs = 2500; // 2.5 seconds

  useEffect(() => {
    startAutoplay();
    return stopAutoplay;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, members.length]);

  function startAutoplay() {
    stopAutoplay();
    autoplayRef.current = window.setInterval(() => {
      if (pausedRef.current) return;
      setCurrentIndex((prev) => (prev === members.length - 1 ? 0 : prev + 1));
    }, autoplayMs) as unknown as number;
  }

  function stopAutoplay() {
    if (autoplayRef.current) {
      window.clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }
  }

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? members.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === members.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // When the page navigates to #team, ensure the carousel starts from
  // Er. Hari Prasad Paudel (if present in the members list).
  useEffect(() => {
    const setIfTeamHash = () => {
      if (typeof window === "undefined") return;
      if (window.location.hash === "#team") {
        const targetName = "Er. Hari Prasad Paudel";
        const idx = members.findIndex((m) => m.name === targetName || m.name.includes("Hari Prasad"));
        if (idx >= 0) {
          setCurrentIndex(idx);
        }
      }
    };

    // Run on mount in case the hash is already present
    setIfTeamHash();
    window.addEventListener("hashchange", setIfTeamHash);
    return () => window.removeEventListener("hashchange", setIfTeamHash);
    // only re-register if members list changes
  }, [members]);

  // Get the previous, current, and next members
  const getPrevIndex = (idx: number) => (idx === 0 ? members.length - 1 : idx - 1);
  const getNextIndex = (idx: number) => (idx === members.length - 1 ? 0 : idx + 1);

  const prevMember = members[getPrevIndex(currentIndex)];
  const currentMember = members[currentIndex];
  const nextMember = members[getNextIndex(currentIndex)];

  return (
    <div className="mx-auto max-w-6xl px-6">
      <div className="relative flex items-center justify-center gap-6 py-12" onMouseEnter={() => { pausedRef.current = true; }} onMouseLeave={() => { pausedRef.current = false; }}>
        {/* Previous Button */}
        <button
          onClick={goToPrev}
          className="absolute left-0 z-10 rounded-full bg-sky-700 hover:bg-sky-800 text-white p-3 shadow-lg transition-colors"
          aria-label="Previous member"
        >
          ←
        </button>

        {/* Left Member (Smaller) */}
        <div className="hidden lg:flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer" onClick={goToPrev}>
          <div className="relative w-32 h-40 rounded-xl overflow-hidden shadow-lg">
            <img
              src={prevMember.image}
              alt={prevMember.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover bg-slate-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sky-900/60 to-transparent"></div>
          </div>
          <div className="mt-3 text-center">
            <p className="text-sm font-semibold text-slate-700">{prevMember.name}</p>
            <p className="text-xs text-slate-500">{prevMember.role}</p>
          </div>
        </div>

        {/* Center Member (Large - Featured) */}
        <div className="flex flex-col items-center">
          <div className="relative w-56 h-72 md:w-64 md:h-80 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform">
            <img
              src={currentMember.image}
              alt={currentMember.name}
              decoding="async"
              className="w-full h-full object-cover bg-slate-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sky-900/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <p className="text-2xl font-bold">{currentMember.name}</p>
              <p className="text-sky-200 text-sm mt-2">{currentMember.role}</p>
            </div>
          </div>
        </div>

        {/* Right Member (Smaller) */}
        <div className="hidden lg:flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer" onClick={goToNext}>
          <div className="relative w-32 h-40 rounded-xl overflow-hidden shadow-lg">
            <img
              src={nextMember.image}
              alt={nextMember.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover bg-slate-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sky-900/60 to-transparent"></div>
          </div>
          <div className="mt-3 text-center">
            <p className="text-sm font-semibold text-slate-700">{nextMember.name}</p>
            <p className="text-xs text-slate-500">{nextMember.role}</p>
          </div>
        </div>

        {/* Next Button */}
        <button
          onClick={goToNext}
          className="absolute right-0 z-10 rounded-full bg-sky-700 hover:bg-sky-800 text-white p-3 shadow-lg transition-colors"
          aria-label="Next member"
        >
          →
        </button>
      </div>

      {/* Indicator Dots */}
      <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
        {members.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            className={`transition-all rounded-full ${
              idx === currentIndex
                ? "bg-sky-700 h-3 w-12"
                : "bg-slate-300 h-3 w-3 hover:bg-slate-400"
            }`}
            aria-label={`Go to team member ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
