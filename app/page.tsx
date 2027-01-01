"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import Header from "./components/Header";
import ClientCarousel from "./components/ClientCarousel";
import ProjectsCarousel from "./components/ProjectsCarousel";
import TeamCarousel from "./components/TeamCarousel";
import Link from 'next/link';
import { allProjects } from '@/lib/projects-json';
import { siteContent, type TeamMember, type StatItem, type ServiceItem } from '@/lib/content';

type ProjectItem = { slug: string; title: string; category: string; location: string; duration: string; budget: string; image: string; description: string; icon: string };
type ContactFormData = { name: string; email: string; message: string };

type ContactSectionProps = {
  formData: ContactFormData;
  setFormData: React.Dispatch<React.SetStateAction<ContactFormData>>;
  handleSubmit: (e: FormEvent) => void;
};

type ContactInfoCardProps = {
  icon: string;
  title: string;
  children: ReactNode;
};

const navLinks = siteContent.navLinks;
const services = siteContent.services;

const featuredProjects: ProjectItem[] = [...allProjects]
  .sort((a, b) => Number(b.id) - Number(a.id))
  .slice(0, 16)
  .map((project) => ({
    title: project.title,
    category: project.category || "Project",
    location: project.location || project.category || "",
    duration: project.duration || project.year || "",
    budget: project.year || "",
    slug: project.slug,
    image: project.image,
    description: project.shortDescription || project.fullDescription || "",
    icon: "💧",
  }));

const heroStats: StatItem[] = siteContent.heroStats;
const team: TeamMember[] = siteContent.team;
const heroBackgrounds = [
  "/photos/46a.jpg",
  "/photos/51a.jpg",
  "/photos/33a.jpg",
  "/photos/31a.jpg",
  "/photos/45a.png",
  "/photos/43a.jpg",
];

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/60 bg-slate-950/90 backdrop-blur-xl text-white shadow-2xl shadow-slate-950/20">
      <div className="mx-auto max-w-7xl px-6 py-4 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-6">
        <div className="flex items-center gap-3">
          <img
            src="/ink-new-logo.jpeg"
            alt="INK Consult logo"
            className="h-12 w-12 object-contain"
          />
          <div className="hidden sm:block">
            <p className="font-semibold">INK Consult</p>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
              Engineering Consultancy
            </p>
          </div>
        </div>

        <nav className="hidden lg:flex items-center justify-center gap-10 text-sm font-semibold text-slate-200">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-white text-slate-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-orange-500/25 transition-transform hover:-translate-y-0.5 hover:bg-orange-400"
        >
          Get in Touch
        </a>
      </div>
    </header>
  );
}

function HeroSection() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % heroBackgrounds.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-sky-100 py-8 text-slate-900 lg:py-10">
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {heroBackgrounds.map((src, index) => (
          <div
            key={src}
            className={`hero-bg-slide absolute inset-0 bg-cover bg-center ${index === slide ? "is-active" : ""}`}
            style={{ backgroundImage: `url('${src}')` }}
          />
        ))}
      </div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-white/84 via-white/56 to-white/16" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-white/14 via-transparent to-white/10" />
      <div className="absolute -left-24 top-10 z-[1] h-48 w-48 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="absolute right-16 bottom-8 z-[1] h-52 w-52 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid items-stretch gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <div className="space-y-5">
            <div className="max-w-2xl space-y-3">
              <p className="hero-fade-up inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-orange-300 shadow-sm">
                <span className="hero-dot h-1.5 w-1.5 rounded-full bg-orange-400" aria-hidden="true" />
                {siteContent.hero.eyebrow}
              </p>
              <h1 className="hero-fade-up hero-delay-1 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[2.6rem]">
                {siteContent.hero.title}
              </h1>
              <p className="hero-fade-up hero-delay-2 max-w-xl text-sm leading-6 text-slate-800 sm:text-base sm:leading-7">
                {siteContent.hero.description}
              </p>
            </div>

            <div className="hero-fade-up hero-delay-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-400"
              >
                {siteContent.hero.primaryCta} <span aria-hidden="true">→</span>
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50"
              >
                {siteContent.hero.secondaryCta}
              </a>
              <a
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                Learn More About Us
              </a>
            </div>

            <div className="hero-fade-up hero-delay-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white px-2 py-2.5 text-center text-slate-950 shadow-sm"
                >
                  <p className="text-xl font-bold text-sky-700 sm:text-2xl">{stat.value}</p>
                  <p className="mt-1 text-[0.62rem] uppercase leading-4 tracking-[0.12em] text-slate-500">
                    {stat.label.split("\n").map((line, index) => (
                      <span key={index} className="block break-words">
                        {line}
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-fade-up hero-delay-2 relative h-[240px] overflow-hidden rounded-[1.35rem] border border-rose-200/70 bg-rose-100 p-2 shadow-md shadow-slate-900/10 sm:h-[280px] sm:p-2.5 lg:h-auto lg:min-h-full">
            <div className="absolute inset-2 overflow-hidden rounded-[1.05rem] border border-white/80 sm:inset-2.5">
              <img
                src="/photos/top.jpg"
                alt="Construction site"
                className="h-full w-full object-cover object-[center_38%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="mx-auto my-4 max-w-7xl rounded-2xl bg-white px-4 py-6 text-slate-900 shadow-md sm:px-5">
      <div className="grid items-start gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <h2 className="text-xl font-semibold sm:text-2xl">About INK Consult Pvt. Ltd.</h2>
          <p className="mt-2.5 text-sm leading-6 text-slate-700">
            Established in 2017 under the Company Act of Nepal, INK Consult is a trusted engineering consulting firm known for its professional excellence, strong ethical foundation, and deep responsibility toward clients and communities. We have consistently delivered high-quality services to government agencies and development partners, building a track record of reliable and results-driven project delivery.
          </p>
          <p className="mt-2.5 text-sm leading-6 text-slate-700">
            Specializing in water resources, INK Consult provides end-to-end consulting services in Irrigation and Agriculture Development, Water Resources Conservation, Groundwater Studies, Flood Management, River Training, Watershed Management, and Environmental Studies. Our team leverages deep technical expertise and local insight to support sustainable water resource management and resilient infrastructure development across Nepal.
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">Team Strength</p>
              <p className="mt-1.5 text-sm text-slate-600">18 full-time professionals supported by a pool of highly experienced specialists on a project basis.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">Client Focus</p>
              <p className="mt-1.5 text-sm text-slate-600">Reliable, ethical delivery for government agencies, development partners, and private clients.</p>
            </div>
          </div>
          <div className="mt-4">
            <a
              href="/about"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              Learn More About Us
            </a>
          </div>
        </div>
        <div className="space-y-3">
          <div className="overflow-hidden rounded-[1.35rem] border border-rose-200/70 bg-rose-100 p-2 shadow-sm">
            <img
              src="/photos/Water%20resources.jpeg"
              alt="Water resources engineering project"
              className="h-40 w-full rounded-[1.05rem] object-cover sm:h-44"
            />
          </div>
          <div className="rounded-xl bg-slate-950 p-4 text-white shadow-md">
            <h3 className="text-base font-semibold">High-impact experience</h3>
            <p className="mt-1.5 text-sm leading-6 text-slate-300">
              Our multidisciplinary team combines technical rigour with innovative thinking to design practical solutions tailored to the unique needs of each project.
            </p>
            <ul className="mt-2.5 space-y-1 text-sm text-slate-300">
              <li>Rehabilitation of Chandra Nahar irrigation system in Saptari</li>
              <li>Design of earthen storage dams for Dang, Gorkha, and southern Lalitpur</li>
              <li>Watershed management planning for the Kulekhani Reservoir</li>
              <li>Flood risk assessment and mitigation planning for Makawanpur and Chitwan</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function MissionVisionSection() {
  return (
    <section className="mx-auto my-4 max-w-7xl rounded-2xl bg-slate-50 px-4 py-6 text-slate-900 shadow-md sm:px-5">
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-950">Our Mission</h2>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            To deliver innovative, sustainable, and high-quality environmental solutions that exceed client expectations while fostering collaborative partnerships built on trust and mutual growth.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-950">Our Vision</h2>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            To lead in sustainable environmental consultancy by delivering innovative solutions that benefit communities, protect ecosystems, and ensure a thriving future through ethical practices and expertise.
          </p>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <a
      href="/services#main-services"
      className="group block rounded-xl border border-sky-50 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="mb-2 text-2xl transition-transform group-hover:scale-105">{service.icon}</div>
      <p className="mb-1 text-base font-semibold text-sky-700">{service.title}</p>
      <p className="mb-2 text-sm text-slate-600">{service.description}</p>
      <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-sky-100 px-2.5 py-1 text-xs font-semibold text-sky-700">
        {service.tag}
      </div>
      <ul className="space-y-1 text-sm text-slate-600">
        {service.highlights.map((highlight, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="mt-0.5 text-sky-500">•</span>
            <span>{highlight}</span>
          </li>
        ))}
      </ul>
    </a>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="bg-white py-6 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <div className="mb-4 text-center">
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">Our Services</h2>
          <p className="mx-auto mt-1.5 max-w-2xl text-sm text-slate-600">
            Comprehensive engineering solutions tailored to your infrastructure needs.
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProjectSection({ featuredProject, sliderProjects }: { featuredProject: ProjectItem; sliderProjects: ProjectItem[] }) {
  return (
    <section id="projects" className="mx-auto my-4 max-w-7xl rounded-2xl bg-white px-4 py-6 text-slate-900 shadow-md sm:px-5">
      <div className="mb-4 text-center">
        <h2 className="text-xl font-bold text-sky-900 sm:text-2xl">Featured Projects</h2>
        <p className="mx-auto mt-1.5 max-w-3xl text-sm text-slate-600">
          We’ve completed more than 50 projects across water resources, road infrastructure, environmental management, and GIS. Explore our highlighted project and browse the slider below.
        </p>
      </div>
      <div className="space-y-4">
        <Link href={`/projects/${featuredProject.slug}`} className="no-underline">
          <div className="overflow-hidden rounded-[1.35rem] border border-rose-200/70 bg-rose-50/60 p-2 shadow-sm transition hover:-translate-y-0.5 sm:p-2.5">
            <div className="grid items-stretch gap-3 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex flex-col justify-center px-2 py-2 sm:px-3 sm:py-3">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-orange-500 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white">
                    Highlighted Project
                  </span>
                  <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-slate-600">
                    {featuredProject.category}
                  </span>
                </div>
                <p className="mt-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-sky-700">Featured Work</p>
                <h3 className="mt-1.5 max-w-3xl text-xl font-bold leading-snug tracking-tight text-slate-950 sm:text-2xl">
                  {featuredProject.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-700">
                  {featuredProject.description}
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-slate-500">Location</p>
                    <p className="mt-0.5 text-sm font-medium text-slate-900">{featuredProject.location}</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-slate-500">Duration</p>
                    <p className="mt-0.5 text-sm font-medium text-slate-900">{featuredProject.duration}</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-slate-500">Budget</p>
                    <p className="mt-0.5 text-sm font-medium text-slate-900">{featuredProject.budget}</p>
                  </div>
                </div>
              </div>
              <div className="relative min-h-[180px] overflow-hidden rounded-[1.05rem] border border-white/80 bg-rose-100 sm:min-h-[220px] lg:min-h-full">
                <img
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  className="h-full w-full object-cover lg:absolute lg:inset-0"
                />
              </div>
            </div>
          </div>
        </Link>
        <div className="space-y-3">
          <ProjectsCarousel projects={sliderProjects} />

          <div className="text-center">
            <a
              href="/projects"
              className="inline-flex items-center justify-center rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-800"
            >
              View All Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ClientsSection() {
  return (
    <section className="mx-auto my-4 max-w-7xl rounded-2xl bg-white px-4 py-6 text-slate-900 shadow-md sm:px-5">
      <h2 className="mb-3 text-center text-xl font-bold text-slate-900 sm:text-2xl">Our Clients</h2>
      <div className="rounded-xl bg-slate-50 p-3">
        <ClientCarousel />
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section id="team" className="bg-white py-6 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <div className="mb-3 text-center">
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">Meet Our Team</h2>
          <p className="mt-1.5 text-sm text-slate-600">Expert engineers and consultants dedicated to excellence</p>
        </div>
        <TeamCarousel members={team} />
      </div>
    </section>
  );
}

function ContactInfoCard({ icon, title, children }: ContactInfoCardProps) {
  return (
    <div className="rounded-xl bg-white p-3 shadow-sm transition-all hover:shadow-md">
      <div className="flex items-start gap-2.5">
        <div className="text-xl">{icon}</div>
        <div>
          <h3 className="mb-0.5 text-sm font-semibold text-sky-900">{title}</h3>
          {children}
        </div>
      </div>
    </div>
  );
}

function ContactSection({ formData, setFormData, handleSubmit }: ContactSectionProps) {
  return (
    <section id="contact" className="mx-auto my-4 max-w-7xl rounded-2xl bg-white py-6 text-slate-900 shadow-md">
      <div className="mx-auto px-4 sm:px-5">
        <div className="mb-4 text-center">
          <h2 className="mb-1.5 text-xl font-bold text-sky-900 sm:text-2xl">
            Let's Build <span className="text-amber-400">together</span>
          </h2>
          <p className="text-sm text-slate-700">Ready to start your project? Contact us today for a free consultation and quote.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2.5">
            <ContactInfoCard icon="📍" title="Visit Us">
              <p className="text-sm text-slate-600">Shankhamul, Lalitpur, Nepal</p>
            </ContactInfoCard>
            <ContactInfoCard icon="📞" title="Call Us">
              <a href="tel:+9779702614971" className="block text-sm text-sky-600 hover:text-sky-800">
                +977-9702614971
              </a>
            </ContactInfoCard>
            <ContactInfoCard icon="✉️" title="Email Us">
              <a href="mailto:info@inkconsult.com.np" className="text-sm text-sky-600 hover:text-sky-800">
                info@inkconsult.com.np
              </a>
            </ContactInfoCard>
            <ContactInfoCard icon="🕐" title="Working Hours">
              <p className="text-sm text-slate-600">Sunday - Friday: 10:00 AM - 5:00 PM</p>
            </ContactInfoCard>
          </div>

          <form onSubmit={handleSubmit} className="rounded-xl bg-white p-4 shadow-sm">
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">Full Name *</label>
                  <input
                    type="text"
                    placeholder="Nirjal Dhaubanjar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 p-2 text-sm transition-colors focus:border-sky-500 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">Email Address *</label>
                  <input
                    type="email"
                    placeholder="nirjal@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 p-2 text-sm transition-colors focus:border-sky-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+977-123-4567"
                    className="w-full rounded-lg border border-slate-200 p-2 text-sm transition-colors focus:border-sky-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">Service Required *</label>
                  <select className="w-full rounded-lg border border-slate-200 p-2 text-sm transition-colors focus:border-sky-500 focus:outline-none">
                    <option>Select a service</option>
                    <option>Water Resources Management</option>
                    <option>Road Infrastructure</option>
                    <option>Environmental Impact Assessment</option>
                    <option>GIS Solutions</option>
                    <option>Feasibility Studies</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-slate-700">Project Details *</label>
                <textarea
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 p-2 text-sm transition-colors focus:border-sky-500 focus:outline-none"
                  rows={3}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-gradient-to-r from-sky-600 to-cyan-600 py-2 text-sm font-semibold text-white transition-all hover:shadow-md"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 shadow-sm">
          <iframe
            title="INK Consult Nepal location"
            src="https://www.google.com/maps?q=INK+CONSULT+PVT+LTD,+Lalitpur+Nepal&z=17&output=embed"
            width="100%"
            height="220"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [formData, setFormData] = useState<ContactFormData>({ name: "", email: "", message: "" });
  const featuredProject = featuredProjects[0];
  const featuredSliderProjects = featuredProjects.slice(1);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <main className="bg-[#f6f8fb] text-slate-900" id="top">
      <Header />
      <HeroSection />
      <AboutSection />
      <MissionVisionSection />
      <ServicesSection />
      <FeaturedProjectSection featuredProject={featuredProject} sliderProjects={featuredSliderProjects} />
      <ClientsSection />
      <TeamSection />
      <ContactSection formData={formData} setFormData={setFormData} handleSubmit={handleSubmit} />
    </main>
  );
}
