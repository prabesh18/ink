"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type Project = {
  slug: string;
  title: string;
  category?: string;
  location?: string;
  image: string;
  icon?: string;
};

export default function ProjectsCarousel({ projects }: { projects: Project[] }) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);
  const autoplayMs = 1500; // autoplay interval in ms (1.5 seconds)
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
  }, [projects.length]);

  useEffect(() => {
    startAutoplay();
    return stopAutoplay;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projects.length]);

  function startAutoplay() {
    stopAutoplay();
    autoplayRef.current = window.setInterval(() => {
      if (pausedRef.current) return;
      setIndex((prev) => {
        const next = (prev + 1) % projects.length;
        goTo(next);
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

  function goTo(i: number) {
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
  }

  const prev = () => goTo(Math.max(index - 1, 0));
  const next = () => goTo(Math.min(index + 1, projects.length - 1));

  return (
    <div className="mx-auto max-w-6xl">
      <div className="relative">
        <button
          onClick={prev}
          className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-lg backdrop-blur hidden md:block"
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
          {projects.map((project, i) => {
            return (
            <Link href={`/projects/${project.slug}`} key={project.slug} className="no-underline">
              <article
                data-card
                className="min-w-[220px] max-w-[240px] flex-shrink-0 snap-start rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <img src={project.image} alt={project.title} loading="lazy" decoding="async" className="h-28 w-full rounded-t-xl object-cover bg-slate-100" />
                <div className="p-3">
                  <div className="flex items-center gap-2.5">
                    <div className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-sky-100 text-sm text-sky-700">{project.icon ?? '→'}</div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-700">{project.category}</p>
                  </div>
                  <h4 className="mt-1.5 line-clamp-2 text-sm font-semibold text-slate-950">{project.title}</h4>
                  <p className="mt-1 text-sm text-slate-600">{project.location}</p>
                  <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sky-100 text-sky-700">→</span>
                    <span>Explore project</span>
                  </div>
                </div>
              </article>
            </Link>
            )
          })}
        </div>

        <button
          onClick={next}
          className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-lg backdrop-blur hidden md:block"
          aria-label="Next"
        >
          →
        </button>
      </div>

      <div className="mt-3 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3 md:hidden">
          <button
            onClick={prev}
            className="flex-1 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-200"
            aria-label="Previous project"
          >
            Previous
          </button>
          <button
            onClick={next}
            className="flex-1 rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
            aria-label="Next project"
          >
            Next
          </button>
        </div>

        <div className="flex items-center justify-center gap-1.5">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-1.5 w-6 rounded-full transition-all ${i === index ? "bg-sky-600" : "bg-slate-300"}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
