"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Header from "../components/Header";
import { majorProjects, allProjects } from "@/lib/projects-json";

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filter, setFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const pausedRef = useRef(false);
  const pageSize = 12;

  useEffect(() => {
    const autoplay = window.setInterval(() => {
      if (pausedRef.current) return;
      setCurrentIndex((prev) => (prev + 1) % majorProjects.length);
    }, 3000);
    return () => window.clearInterval(autoplay);
  }, [majorProjects.length]);

  const categories = ["All", "Water Resources", "Irrigation", "Civil Works", "River Management"];

  const goToSlide = (index: number) => {
    setCurrentIndex(Math.max(0, Math.min(index, majorProjects.length - 1)));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % majorProjects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + majorProjects.length) % majorProjects.length);
  };

  const filteredProjects = filter === "All" 
    ? allProjects 
    : allProjects.filter(p => p.category === filter);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / pageSize));
  const paginatedProjects = filteredProjects.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  return (
    <main className="bg-[#f6f8fb] text-slate-950">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 to-blue-50 py-7">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-5">
          <h1 className="mb-1.5 text-2xl font-bold text-sky-900 sm:text-3xl">Our Projects</h1>
          <p className="mx-auto max-w-3xl text-sm text-slate-700">Portfolio of successful infrastructure projects across Nepal</p>
        </div>
      </section>

      {/* Latest 10 Projects */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
        <div className="mb-4">
          <h2 className="mb-1 text-xl font-bold text-slate-900 sm:text-2xl">Latest Projects</h2>
          <p className="text-sm text-slate-600">Recent work — click to view details</p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {([...allProjects].sort((a, b) => Number(b.id) - Number(a.id)).slice(0, 10)).map((project) => (
            <Link key={project.id} href={`/projects/${project.slug}`} className="group">
              <div className="overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:shadow-md">
                <div className="h-28 overflow-hidden">
                  <img src={project.image} alt={project.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <div className="p-2.5">
                  <h3 className="line-clamp-2 text-sm font-semibold text-slate-900">{project.title}</h3>
                  <div className="mt-1 text-xs text-slate-500">{project.location || project.category}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Major Projects Carousel */}
      <section className="bg-slate-900 py-6 md:py-7">
        <div className="mx-auto max-w-6xl px-4 md:px-5">
          <div className="mb-4">
            <h2 className="mb-1 text-xl font-bold text-white sm:text-2xl">Major Projects</h2>
            <p className="text-sm text-slate-300">Featured flagship infrastructure developments</p>
          </div>

          {/* Carousel Container */}
          <div className="relative group" onMouseEnter={() => { pausedRef.current = true; }} onMouseLeave={() => { pausedRef.current = false; }}>
            {/* Main Carousel */}
            <div className="relative h-52 overflow-hidden rounded-[1.35rem] border border-rose-200/40 md:h-[260px]">
              <div className="relative w-full h-full">
                {majorProjects.map((project, index) => {
                  return (
                  <Link href={`/projects/${project.slug}`} key={index} className={`absolute inset-0 transition-opacity duration-500 ${index === currentIndex ? 'opacity-100 pointer-events-auto z-20' : 'opacity-0 pointer-events-none'}`}>
                    {/* Background Image */}
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{
                        backgroundImage: `url("${project.image}")`,
                      }}
                    >
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent"></div>
                    </div>

                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col justify-between p-4 md:p-5">
                      <div className="flex items-center gap-3">
                        <span className="inline-block rounded-full bg-amber-400 px-2.5 py-1 text-xs font-semibold text-slate-900">
                          {project.category}
                        </span>
                      </div>

                      <div className="max-w-2xl">
                        <h3 className="mb-1.5 text-xl font-bold text-white md:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mb-2.5 line-clamp-2 text-sm text-slate-100">
                          {project.shortDescription}
                        </p>
                        <div className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-3 py-1.5 text-sm font-semibold text-slate-900 transition-colors">
                          View Project <span>↗</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                  )
                })}
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white rounded-full p-2.5 transition-all hidden md:flex items-center justify-center"
                aria-label="Previous slide"
              >
                ←
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white rounded-full p-2.5 transition-all hidden md:flex items-center justify-center"
                aria-label="Next slide"
              >
                →
              </button>
            </div>

            {/* Carousel Indicators */}
            <div className="mt-3 flex flex-wrap justify-center gap-1.5">
              {majorProjects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all ${
                    index === currentIndex
                      ? 'bg-amber-400 w-7 h-1.5 rounded-full'
                      : 'bg-slate-500 w-1.5 h-1.5 rounded-full hover:bg-slate-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Projects Grid */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
        <div className="mb-4">
          <h2 className="mb-3 text-xl font-bold text-slate-950 sm:text-2xl">All Projects</h2>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setFilter(cat);
                }}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold transition-all ${
                  filter === cat
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {paginatedProjects.map((project, index) => {
            return (
            <Link href={`/projects/${project.slug}`} key={index} className="group">
              <div className="overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:shadow-md">
                <div className="relative h-32 overflow-hidden">
                  <img src={project.image} alt={project.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="text-sm font-semibold text-white">{project.year}</span>
                  </div>
                </div>
                <div className="p-3">
                  <span className="mb-1 inline-block rounded-full bg-sky-100 px-2.5 py-1 text-xs font-semibold text-sky-700">{project.category}</span>
                  <h3 className="line-clamp-2 text-sm font-semibold text-sky-900 sm:text-base">{project.title}</h3>
                  <div className="mt-1.5 text-sm font-semibold text-sky-600 hover:text-sky-800">View Details →</div>
                </div>
              </div>
            </Link>
            )
          })}
        </div>

        <div className="mt-5 flex flex-col items-center gap-2.5 md:flex-row md:justify-center md:gap-4">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${currentPage === 1 ? 'bg-slate-200 text-slate-500 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
          >
            Previous
          </button>

          <div className="text-sm font-semibold text-slate-700">
            Page {currentPage} of {totalPages}
          </div>

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${currentPage === totalPages ? 'bg-slate-200 text-slate-500 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
          >
            Next
          </button>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="bg-gradient-to-r from-sky-700 to-cyan-600 py-6 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-5">
          <div className="grid grid-cols-1 gap-3 text-center md:grid-cols-3">
            <div>
              <div className="mb-1 text-2xl font-bold">{allProjects.length}+</div>
              <div className="text-sm text-sky-100">Projects Delivered</div>
            </div>
            <div>
              <div className="mb-1 text-2xl font-bold">{categories.length - 1}</div>
              <div className="text-sm text-sky-100">Categories</div>
            </div>
            <div>
              <div className="mb-1 text-2xl font-bold">98%</div>
              <div className="text-sm text-sky-100">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-7 text-center sm:px-5">
        <h2 className="mb-1.5 text-xl font-bold text-sky-900 sm:text-2xl">Ready to Work With Us?</h2>
        <p className="mb-3 text-sm text-slate-700">Let's discuss your infrastructure project</p>
        <a href="/#contact" className="inline-block rounded-lg bg-sky-700 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-sky-800">Contact Us Today</a>
      </section>

    </main>
  );
}