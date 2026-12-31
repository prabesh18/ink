"use client";

import { useState, type FormEvent, type ReactNode } from "react";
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
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-cyan-50 py-16 text-slate-900 lg:py-20">
      <div className="absolute inset-0 bg-[url('/photos/46a.jpg')] bg-cover bg-center opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/75 to-sky-50/70" />
      <div className="absolute -left-24 top-16 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="absolute right-20 bottom-16 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div className="space-y-7">
            <div className="max-w-3xl space-y-5">
              <p className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-orange-300 shadow-sm">
                {siteContent.hero.eyebrow}
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                {siteContent.hero.title}
              </h1>
              <p className="text-lg leading-8 text-slate-700 max-w-2xl">
                {siteContent.hero.description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-orange-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-400"
              >
                {siteContent.hero.primaryCta} <span aria-hidden="true">→</span>
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold text-slate-800 shadow-sm transition hover:border-sky-300 hover:bg-sky-50"
              >
                {siteContent.hero.secondaryCta}
              </a>
              <a
                href="/about"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-slate-900 px-7 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-slate-800"
              >
                Learn More About Us
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white/95 p-4 text-center text-slate-950 border border-slate-200 shadow-sm overflow-hidden"
                >
                  <p className="text-3xl font-bold text-sky-700">{stat.value}</p>
                  <p className="mt-2 text-[0.68rem] uppercase tracking-[0.18em] leading-5 text-slate-500">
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

          <div className="rounded-[1.75rem] border border-white/70 bg-white/80 p-3 shadow-xl shadow-slate-900/10">
            <div className="overflow-hidden rounded-[1.35rem] border border-slate-200">
              <img
                src="/photos/top.jpg"
                alt="Construction site"
                className="h-[420px] w-full object-cover lg:h-[480px]"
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
    <section id="about" className="bg-white text-slate-900 mx-auto max-w-7xl px-6 py-16 rounded-[1.5rem] shadow-lg my-8">
      <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        <div>
          <h2 className="text-3xl font-semibold">About INK Consult Pvt. Ltd.</h2>
          <p className="mt-6 text-slate-700 leading-8">
            Established in 2017 under the Company Act of Nepal, INK Consult is a trusted engineering consulting firm known for its professional excellence, strong ethical foundation, and deep responsibility toward clients and communities. We have consistently delivered high-quality services to government agencies and development partners, building a track record of reliable and results-driven project delivery.
          </p>
          <p className="mt-6 text-slate-700 leading-8">
            Specializing in water resources, INK Consult provides end-to-end consulting services in Irrigation and Agriculture Development, Water Resources Conservation, Groundwater Studies, Flood Management, River Training, Watershed Management, and Environmental Studies. Our team leverages deep technical expertise and local insight to support sustainable water resource management and resilient infrastructure development across Nepal.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-6 shadow-sm border border-slate-200">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">Team Strength</p>
              <p className="mt-3 text-slate-600">18 full-time professionals supported by a pool of highly experienced specialists on a project basis.</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-6 shadow-sm border border-slate-200">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">Client Focus</p>
              <p className="mt-3 text-slate-600">Reliable, ethical delivery for government agencies, development partners, and private clients.</p>
            </div>
          </div>
          <div className="mt-10">
            <a
              href="/about"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-slate-950/20 hover:bg-slate-800 transition-all"
            >
              Learn More About Us
            </a>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl">
            <img
              src="/photos/Water%20resources.jpeg"
              alt="Water resources engineering project"
              className="h-80 w-full object-cover"
            />
          </div>
          <div className="rounded-2xl bg-slate-950 p-8 text-white shadow-2xl">
            <h3 className="text-xl font-semibold">High-impact experience</h3>
            <p className="mt-4 text-slate-300 leading-7">
              Our multidisciplinary team combines technical rigour with innovative thinking to design practical solutions tailored to the unique needs of each project.
            </p>
            <ul className="mt-6 space-y-3 text-slate-300 text-sm">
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
    <section className="bg-slate-50 text-slate-900 mx-auto max-w-7xl px-6 py-16 rounded-[1.5rem] shadow-lg my-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-lg">
          <h2 className="text-3xl font-semibold text-slate-950">Our Mission</h2>
          <p className="mt-6 text-slate-700 leading-8">
            To deliver innovative, sustainable, and high-quality environmental solutions that exceed client expectations while fostering collaborative partnerships built on trust and mutual growth.
          </p>
        </div>
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-lg">
          <h2 className="text-3xl font-semibold text-slate-950">Our Vision</h2>
          <p className="mt-6 text-slate-700 leading-8">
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
      className="group block rounded-2xl border border-sky-50 bg-white p-8 shadow-md transition-all hover:-translate-y-1 hover:shadow-2xl"
    >
      <div className="text-5xl mb-4 transition-transform group-hover:scale-105">{service.icon}</div>
      <p className="font-semibold text-lg text-sky-700 mb-2">{service.title}</p>
      <p className="text-sm text-slate-600 mb-4">{service.description}</p>
      <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
        {service.tag}
      </div>
      <ul className="space-y-2 text-sm text-slate-600">
        {service.highlights.map((highlight, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="mt-1 text-sky-500">•</span>
            <span>{highlight}</span>
          </li>
        ))}
      </ul>
    </a>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="bg-white text-slate-900 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900">Our Services</h2>
          <p className="mt-4 text-slate-600 text-lg max-w-2xl mx-auto">
            Comprehensive engineering solutions tailored to your infrastructure needs.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
    <section id="projects" className="bg-white text-slate-900 mx-auto max-w-7xl px-6 py-16 rounded-[1.5rem] shadow-lg my-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-sky-900">Featured Projects</h2>
        <p className="mt-4 text-slate-600 text-lg max-w-3xl mx-auto">
          We’ve completed more than 50 projects across water resources, road infrastructure, environmental management, and GIS. Explore our highlighted project and browse the slider below.
        </p>
      </div>
      <div className="space-y-10">
        <Link href={`/projects/${featuredProject.slug}`} className="no-underline">
          <div className="mx-auto max-w-full rounded-[2rem] border border-slate-800 bg-slate-950 p-10 text-white shadow-2xl shadow-slate-950/20 transition hover:-translate-y-0.5">
            <div className="flex flex-wrap gap-4">
              <span className="rounded-full bg-orange-500 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white">
                Highlighted Project
              </span>
              <span className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/80">
                {featuredProject.category}
              </span>
            </div>
            <div className="mt-10 space-y-8">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Featured Work</p>
                <h3 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight md:text-4xl">
                  {featuredProject.title}
                </h3>
                <p className="mt-4 text-slate-300 max-w-2xl">
                  {featuredProject.description}
                </p>
              </div>
              <div className="overflow-hidden rounded-[1.75rem] border border-slate-800 bg-slate-900 shadow-xl shadow-slate-950/20">
                <img
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  className="h-[320px] w-full object-cover"
                />
              </div>
              <div className="grid gap-6 sm:grid-cols-3 text-sm text-slate-300">
                <div className="space-y-1">
                  <p className="font-semibold text-white">Location</p>
                  <p>{featuredProject.location}</p>
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-white">Duration</p>
                  <p>{featuredProject.duration}</p>
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-white">Budget</p>
                  <p>{featuredProject.budget}</p>
                </div>
              </div>
            </div>
          </div>
        </Link>
        <div className="space-y-6">
          <ProjectsCarousel projects={sliderProjects} />

          <div className="text-center">
            <a
              href="/projects"
              className="inline-flex items-center justify-center rounded-full bg-slate-950 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-slate-950/20 hover:bg-sky-800 transition"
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
    <section className="bg-white text-slate-900 mx-auto max-w-7xl px-6 py-16 rounded-[1.5rem] shadow-lg my-8">
      <h2 className="text-4xl font-bold text-center text-slate-900 mb-12">Our Clients</h2>
      <div className="rounded-2xl p-12 bg-slate-50">
        <ClientCarousel />
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section id="team" className="bg-white text-slate-900 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900">Meet Our Team</h2>
          <p className="mt-4 text-slate-600 text-lg">Expert engineers and consultants dedicated to excellence</p>
        </div>
        <TeamCarousel members={team} />
      </div>
    </section>
  );
}

function ContactInfoCard({ icon, title, children }: ContactInfoCardProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all">
      <div className="flex gap-4 items-start">
        <div className="text-4xl">{icon}</div>
        <div>
          <h3 className="font-semibold text-sky-900 text-lg mb-2">{title}</h3>
          {children}
        </div>
      </div>
    </div>
  );
}

function ContactSection({ formData, setFormData, handleSubmit }: ContactSectionProps) {
  return (
    <section id="contact" className="bg-white text-slate-900 py-16 rounded-[1.5rem] shadow-lg mx-auto max-w-7xl my-8">
      <div className="mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-sky-900 mb-4">
            Let's Build <span className="text-amber-400">together</span>
          </h2>
          <p className="text-xl text-slate-700">Ready to start your project? Contact us today for a free consultation and quote.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <ContactInfoCard icon="📍" title="Visit Us">
              <p className="text-slate-600">Shankhamul, Lalitpur, Nepal</p>
            </ContactInfoCard>
            <ContactInfoCard icon="📞" title="Call Us">
              <a href="tel:+9779702614971" className="text-sky-600 hover:text-sky-800 block">
                +977-9702614971
              </a>
            </ContactInfoCard>
            <ContactInfoCard icon="✉️" title="Email Us">
              <a href="mailto:info@inkconsult.com.np" className="text-sky-600 hover:text-sky-800">
                info@inkconsult.com.np
              </a>
            </ContactInfoCard>
            <ContactInfoCard icon="🕐" title="Working Hours">
              <p className="text-slate-600">Sunday - Friday: 10:00 AM - 5:00 PM</p>
            </ContactInfoCard>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl">
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    placeholder="Nirjal Dhaubanjar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address *</label>
                  <input
                    type="email"
                    placeholder="nirjal@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+977-123-4567"
                    className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Service Required *</label>
                  <select className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 focus:outline-none transition-colors">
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
                <label className="block text-sm font-semibold text-slate-700 mb-2">Project Details *</label>
                <textarea
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 focus:outline-none transition-colors"
                  rows={5}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-sky-600 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
        <div className="mt-12 rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
          <iframe
            title="INK Consult Nepal location"
            src="https://www.google.com/maps?q=INK+CONSULT+PVT+LTD,+Lalitpur+Nepal&z=17&output=embed"
            width="100%"
            height="420"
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
    <main className="bg-white text-slate-900" id="top">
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
