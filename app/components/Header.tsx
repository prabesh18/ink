"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const scrollToTop = () => {
    if (typeof window === "undefined") return;
    const topElement = document.getElementById("top");
    if (topElement) {
      topElement.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (window.location.hash !== "#top") {
      history.replaceState(null, "", "/#top");
    }
  };

  const handleHomeClick = (e: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (typeof window === "undefined") return;
    if (pathname === "/") {
      e.preventDefault();
      scrollToTop();
    } else {
      router.push("/#top");
    }
  };

  const linkClass = "text-sm font-medium text-slate-200 transition-colors hover:text-white";

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/95 text-white shadow-md shadow-slate-950/20 backdrop-blur">
      <div className="mx-auto flex w-full max-w-none items-center justify-between gap-3 px-4 py-2 sm:px-8 lg:px-12 xl:px-16">
        <Link href="/#top" aria-label="Go to home" onClick={handleHomeClick} className="inline-flex items-center gap-2.5">
          <div className="rounded-md bg-white p-0.5 shadow-sm">
            <img src="/ink-new-logo.jpeg" alt="INK Consult logo" className="h-9 w-9 object-contain" />
          </div>
          <span className="text-sm font-semibold tracking-wide text-slate-100">INK Consult Pvt. Ltd.</span>
        </Link>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-7">
            <li>
              <Link href="/#top" onClick={handleHomeClick} className={linkClass}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className={linkClass}>
                About
              </Link>
            </li>
            <li>
              <Link href="/services" className={linkClass}>
                Services
              </Link>
            </li>
            <li>
              <Link href="/projects" className={linkClass}>
                Projects
              </Link>
            </li>
            <li>
              <Link href="/contact" className={linkClass}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-400 sm:inline-flex"
          >
            Get in Touch
            <span aria-hidden="true">→</span>
          </Link>
          <button
            type="button"
            className="rounded-md border border-white/20 px-3 py-2 text-sm font-medium md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            Menu
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/10 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link href="/#top" onClick={handleHomeClick} className={linkClass}>
              Home
            </Link>
            <Link href="/about" onClick={() => setOpen(false)} className={linkClass}>
              About
            </Link>
            <Link href="/services" onClick={() => setOpen(false)} className={linkClass}>
              Services
            </Link>
            <Link href="/projects" onClick={() => setOpen(false)} className={linkClass}>
              Projects
            </Link>
            <Link href="/contact" onClick={() => setOpen(false)} className={linkClass}>
              Contact
            </Link>
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary w-fit">
              Get in Touch
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
