"use client";

import { useEffect, useRef, useState } from "react";

const clients = [
  {
    name: "Federal Water Management Resource Center, Kulekhani",
    src: "https://via.placeholder.com/240x160?text=Kabelli+Hydropower",
    logo: "/photos/fwmrc.png",
    url: "https://fwmrc.gov.np/",
  },
  {
    name: "Department of Water Resources and Irrigation",
    src: "https://via.placeholder.com/240x160?text=POWERCHINA",
    logo: "/photos/fwmrc.png",
    url: "https://dwri.gov.np/",
  },
  {
    name: "Ministry of Energy, Water Resources and Irrigation",
    src: "https://via.placeholder.com/240x160?text=MoUD",
    logo: "/photos/fwmrc.png",
    url: "https://moewri.gov.np/",
  },
  {
    name: "Terai Madhesh Prosperity Program, MoFAGA",
    src: "https://via.placeholder.com/240x160?text=NWEDC",
    logo: "/photos/fwmrc.png",
    url: "https://tmpp.mofaga.gov.np",
  },
  {
    name: "UNDP Nepal – Renewable Energy for Rural Livelihood",
    src: "https://via.placeholder.com/240x160?text=MoFE",
    logo: "/photos/undp.png",
    url: "https://www.undp.org/nepal/projects/rerl",
  },
  {
    name: "President Chure-Terai Madhesh Conservation Development Board",
    src: "https://via.placeholder.com/240x160?text=ADB",
    logo: "/photos/fwmrc.png",
    url: "https://www.chureboard.gov.np/",
  },
  {
    name: "Alternative Energy Promotion Centre",
    src: "https://via.placeholder.com/240x160?text=World+Bank",
    logo: "/photos/fwmrc.png",
    url: "https://www.aepc.gov.np/",
  },
  {
    name: "National Botanical Garden, Godawari",
    src: "www.nbg.gov.np",
    logo: "/photos/fwmrc.png",
    url: "https://www.nbg.gov.np/",
  },
  {
    name: "Chanda Mohana Irrigation Management Office, Koshi Province",
    src: "www.nbg.gov.np",
    logo: "/photos/fwmrc.png",
    url: "https://cmimo.koshi.gov.np/",
  },
  {
    name: "Asian Development Bank",
    src: "www.nbg.gov.np",
    logo: "/photos/ADB.png",
    url: "https://www.adb.org/",
  },
  
];

export default function ClientCarousel() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);
  const autoplayMs = 1750; // autoplay interval in ms (1.75 seconds per slide)
  const autoplayRef = useRef<number | null>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const getNearestIndex = () => {
      const cards = Array.from(el.querySelectorAll("[data-card]")) as HTMLElement[];
      if (!cards.length) return 0;
      let nearestIndex = 0;
      let minDistance = Infinity;
      cards.forEach((card, i) => {
        const distance = Math.abs(el.scrollLeft - card.offsetLeft);
        if (distance < minDistance) {
          minDistance = distance;
          nearestIndex = i;
        }
      });
      return nearestIndex;
    };

    const onScroll = () => {
      setIndex(getNearestIndex());
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    startAutoplay();
    return stopAutoplay;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clients.length]);

  function startAutoplay() {
    stopAutoplay();
    autoplayRef.current = window.setInterval(() => {
      if (pausedRef.current) return;
      setIndex((prev) => {
        const next = (prev + 1) % clients.length;
        scrollTo(next);
        return next;
      });
    }, autoplayMs) as unknown as number;
  }

  function stopAutoplay() {
    if (autoplayRef.current) {
      window.clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }
  }

  const scrollTo = (i: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelectorAll("[data-card]")[i] as HTMLElement | undefined;
    if (card) {
      const paddingLeft = parseInt(getComputedStyle(el).paddingLeft, 10) || 0;
      const wrapsToStart = i === 0 && el.scrollLeft > el.clientWidth;
      el.scrollTo({
        left: Math.max(card.offsetLeft - paddingLeft, 0),
        behavior: wrapsToStart ? "auto" : "smooth",
      });
      setIndex(i);
    }
  };

  const prev = () => scrollTo(Math.max(index - 1, 0));
  const next = () => scrollTo(Math.min(index + 1, clients.length - 1));

  return (
    <div className="mx-auto max-w-6xl">
      <div className="relative">
        <button
          onClick={prev}
          className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-lg backdrop-blur md:block hidden"
          aria-label="Previous"
        >
          ←
        </button>
        <div
          ref={scrollerRef}
          onMouseEnter={() => { pausedRef.current = true; }}
          onMouseLeave={() => { pausedRef.current = false; }}
          className="carousel-scroller mx-4 flex gap-2.5 px-2 py-2"
        >
          {clients.map((c, i) => (
            <div
              key={c.name}
              data-card
              className="min-w-[168px] max-w-[196px] flex-shrink-0 snap-start rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm"
            >
              <a href={c.url ?? '#'} target="_blank" rel="noopener noreferrer" className="block">
                <div className="flex h-20 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-50">
                  <img
                    src={c.logo ?? c.src}
                    alt={c.name}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-full object-contain p-3"
                  />
                </div>
                <div className="mt-2 text-sm font-semibold text-slate-700 text-center">{c.name}</div>
              </a>
            </div>
          ))}
        </div>
        <button
          onClick={next}
          className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-lg backdrop-blur md:block hidden"
          aria-label="Next"
        >
          →
        </button>
      </div>

      <div className="mt-3 flex items-center justify-center gap-1.5">
        {clients.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={`h-1.5 w-6 rounded-full transition-all ${i === index ? "bg-sky-600" : "bg-slate-300"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
