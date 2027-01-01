"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type RevealKind = "up" | "left" | "right";

type RevealTarget = {
  el: HTMLElement;
  kind: RevealKind;
};

const CONTAINER_SELECTOR = [
  "article",
  "form",
  ".carousel-scroller",
  "[class*='rounded-xl']",
  "[class*='rounded-2xl']",
  "[class*='rounded-[1']",
].join(", ");

function isInternalPath(pathname: string) {
  return pathname.startsWith("/admin") || pathname.startsWith("/content-editor");
}

function isSubstantial(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  return rect.width >= 140 && rect.height >= 70;
}

function columnDirection(el: HTMLElement): RevealKind {
  const parent = el.parentElement;
  if (!parent) return "up";

  const style = getComputedStyle(parent);
  if (style.display !== "grid") return "up";

  const columns = style.gridTemplateColumns.split(" ").filter(Boolean).length;
  if (columns < 2) return "up";

  const siblings = Array.from(parent.children).filter(
    (child): child is HTMLElement => child instanceof HTMLElement,
  );
  const index = siblings.indexOf(el);
  if (index < 0) return "up";

  const column = index % columns;
  if (column === 0) return "right";
  if (column === columns - 1) return "left";
  return "up";
}

function collectRevealTargets(): RevealTarget[] {
  const pathname = window.location.pathname;
  if (isInternalPath(pathname)) return [];

  const main = document.querySelector("main");
  if (!main) return [];

  const hero = pathname === "/" ? main.querySelector("section") : null;
  const candidates = Array.from(main.querySelectorAll<HTMLElement>(CONTAINER_SELECTOR)).filter((el) => {
    if (el.tagName === "SECTION") return false;
    if (hero?.contains(el)) return false;
    if (el.closest("header, nav")) return false;
    if (el.closest(".carousel-scroller") && !el.classList.contains("carousel-scroller")) return false;
    return isSubstantial(el);
  });

  const leaves = candidates.filter(
    (el) => !candidates.some((other) => other !== el && other.contains(el)),
  );

  const targets: RevealTarget[] = leaves.map((el) => ({
    el,
    kind: el.classList.contains("carousel-scroller") ? "up" : columnDirection(el),
  }));

  const add = (el: HTMLElement | null, kind: RevealKind = "up") => {
    if (!el || hero?.contains(el)) return;
    if (targets.some((target) => target.el === el || target.el.contains(el) || el.contains(target.el))) {
      return;
    }
    targets.push({ el, kind });
  };

  main.querySelectorAll<HTMLElement>("h1, h2").forEach((heading) => {
    if (hero?.contains(heading)) return;
    if (heading.closest("article, form, .carousel-scroller")) return;
    if (leaves.some((leaf) => leaf.contains(heading))) return;
    const block = heading.parentElement;
    if (block && leaves.some((leaf) => block.contains(leaf))) {
      add(heading, "up");
      return;
    }
    add(block, "up");
  });

  main.querySelectorAll<HTMLElement>("iframe").forEach((frame) => {
    add(frame.parentElement, "up");
  });

  if (pathname.startsWith("/projects/") && pathname !== "/projects/all") {
    main.querySelectorAll<HTMLElement>(":scope > div > *").forEach((block) => {
      if (block.matches("section")) return;
      add(block, block.classList.contains("grid") ? "up" : columnDirection(block));
    });
  }

  const footerGrid = document.querySelector<HTMLElement>("footer .grid");
  footerGrid?.querySelectorAll<HTMLElement>(":scope > *").forEach((column) => {
    targets.push({ el: column, kind: columnDirection(column) });
  });

  const footerNote = document.querySelector<HTMLElement>("footer .border-t");
  if (footerNote) targets.push({ el: footerNote, kind: "up" });

  return targets;
}

function wheelDelta(event: WheelEvent) {
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) return event.deltaY * 16;
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) return event.deltaY * window.innerHeight;
  return event.deltaY;
}

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (isInternalPath(pathname)) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let observer: IntersectionObserver | null = null;
    let onScroll: (() => void) | null = null;
    const wheelCleanups: Array<() => void> = [];

    const frame = window.requestAnimationFrame(() => {
      document.querySelectorAll<HTMLElement>(".carousel-scroller").forEach((scroller) => {
        const onWheel = (event: WheelEvent) => {
          if (event.ctrlKey || event.metaKey) return;
          if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
          event.preventDefault();
          window.scrollBy(0, wheelDelta(event));
        };
        scroller.addEventListener("wheel", onWheel, { passive: false });
        wheelCleanups.push(() => scroller.removeEventListener("wheel", onWheel));
      });

      const targets = collectRevealTargets();

      targets.forEach((target, index) => {
        const rect = target.el.getBoundingClientRect();
        const inView = rect.bottom > 0 && rect.top < window.innerHeight;
        target.el.dataset.reveal = target.kind;
        target.el.style.setProperty(
          "--reveal-delay",
          inView || reduceMotion ? "0ms" : `${Math.min(index % 4, 3) * 90}ms`,
        );
        if (reduceMotion) target.el.classList.add("is-visible");
      });

      if (reduceMotion) return;

      document.documentElement.classList.add("reveal-ready");

      const revealVisibleOrPassed = () => {
        targets.forEach((target) => {
          if (target.el.classList.contains("is-visible")) return;
          const rect = target.el.getBoundingClientRect();
          if (rect.top < window.innerHeight + 48) {
            target.el.style.setProperty("--reveal-delay", "0ms");
            target.el.classList.add("is-visible");
            observer?.unobserve(target.el);
          }
        });
      };

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            (entry.target as HTMLElement).style.setProperty("--reveal-delay", "0ms");
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          });
        },
        { threshold: 0.01, rootMargin: "0px 0px 12% 0px" },
      );

      targets.forEach((target) => observer?.observe(target.el));
      onScroll = revealVisibleOrPassed;
      revealVisibleOrPassed();
      window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
      window.addEventListener("resize", revealVisibleOrPassed);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      wheelCleanups.forEach((cleanup) => cleanup());
      if (onScroll) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
      document.documentElement.classList.remove("reveal-ready");
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((target) => {
        target.classList.remove("is-visible");
        target.style.removeProperty("--reveal-delay");
        delete target.dataset.reveal;
      });
    };
  }, [pathname]);

  return null;
}
