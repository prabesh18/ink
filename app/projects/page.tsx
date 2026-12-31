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
    <main className="bg-white text-slate-950">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 to-blue-50 py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-4xl font-bold text-sky-900 mb-4">Our Projects</h1>
          <p className="text-xl text-slate-700 max-w-3xl mx-auto">Portfolio of successful infrastructure projects across Nepal</p>
        </div>
      </section>

      {/* Latest 10 Projects */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Latest Projects</h2>
          <p className="text-slate-600">Recent work — click to view details</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {([...allProjects].sort((a, b) => Number(b.id) - Number(a.id)).slice(0, 10)).map((project) => (
            <Link key={project.id} href={`/projects/${project.slug}`} className="group">
              <div className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition-all">
                <div className="h-40 overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-slate-900 line-clamp-2">{project.title}</h3>
                  <div className="text-xs text-slate-500 mt-2">{project.location || project.category}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Major Projects Carousel */}
      <section className="bg-slate-900 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Major Projects</h2>
            <p className="text-slate-300">Featured flagship infrastructure developments</p>
          </div>

          {/* Carousel Container */}
          <div className="relative group" onMouseEnter={() => { pausedRef.current = true; }} onMouseLeave={() => { pausedRef.current = false; }}>
            {/* Main Carousel */}
            <div className="relative overflow-hidden rounded-3xl h-96 md:h-[500px]">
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
                    <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-12">
                      <div className="flex items-center gap-3">
                        <span className="inline-block px-4 py-2 bg-amber-400 text-slate-900 font-semibold text-sm md:text-base rounded-full">
                          {project.category}
                        </span>
                      </div>

                      <div className="max-w-2xl">
                        <h3 className="text-3xl md:text-5xl font-bold text-white mb-3 md:mb-4">
                          {project.title}
                        </h3>
                        <p className="text-lg text-slate-100 mb-6">
                          {project.shortDescription}
                        </p>
                        <div className="inline-flex items-center gap-2 px-6 py-3 bg-amber-400 text-slate-900 font-semibold rounded-lg transition-colors">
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
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white rounded-full p-3 transition-all hidden md:flex items-center justify-center"
                aria-label="Previous slide"
              >
                ←
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white rounded-full p-3 transition-all hidden md:flex items-center justify-center"
                aria-label="Next slide"
              >
                →
              </button>
            </div>

            {/* Carousel Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {majorProjects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all ${
                    index === currentIndex
                      ? 'bg-amber-400 w-8 h-2 rounded-full'
                      : 'bg-slate-500 w-2 h-2 rounded-full hover:bg-slate-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Projects Grid */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-slate-950 mb-8">All Projects</h2>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setFilter(cat);
                }}
                className={`px-4 py-2 rounded-full font-semibold transition-all ${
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {paginatedProjects.map((project, index) => {
            return (
            <Link href={`/projects/${project.slug}`} key={index} className="group">
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 group">
                <div className="relative overflow-hidden h-48">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="text-white text-sm font-semibold">{project.year}</span>
                  </div>
                </div>
                <div className="p-6">
                  <span className="inline-block px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-xs font-semibold mb-2">{project.category}</span>
                  <h3 className="font-semibold text-lg text-sky-900 line-clamp-3">{project.title}</h3>
                  <div className="mt-4 text-sky-600 hover:text-sky-800 font-semibold text-sm">View Details →</div>
                </div>
              </div>
            </Link>
            )
          })}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 md:flex-row md:justify-center md:gap-6">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className={`rounded-full px-6 py-3 text-sm font-semibold transition ${currentPage === 1 ? 'bg-slate-200 text-slate-500 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
          >
            Previous
          </button>

          <div className="text-sm font-semibold text-slate-700">
            Page {currentPage} of {totalPages}
          </div>

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`rounded-full px-6 py-3 text-sm font-semibold transition ${currentPage === totalPages ? 'bg-slate-200 text-slate-500 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
          >
            Next
          </button>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="bg-gradient-to-r from-sky-700 to-cyan-600 text-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">{allProjects.length}+</div>
              <div className="text-sky-100">Projects Delivered</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">{categories.length - 1}</div>
              <div className="text-sky-100">Categories</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-sky-100">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h2 className="text-4xl font-bold text-sky-900 mb-4">Ready to Work With Us?</h2>
        <p className="text-xl text-slate-700 mb-8">Let's discuss your infrastructure project</p>
        <a href="/#contact" className="inline-block px-8 py-3 bg-sky-700 text-white rounded-lg font-semibold hover:bg-sky-800 transition-all">Contact Us Today</a>
      </section>

    </main>
  );
}