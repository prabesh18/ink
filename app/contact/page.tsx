'use client';

import { useState } from 'react';

import Header from "../components/Header";
import { siteContent } from '@/lib/content';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <main className="bg-white text-slate-950">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 to-blue-50 py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-4xl font-bold text-sky-900 mb-4">Contact Us</h1>
          <p className="text-xl text-slate-700">Get in touch for consulting, design, and supervision services</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold text-sky-900 mb-8">Get in Touch</h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="text-4xl flex-shrink-0">📍</div>
                <div>
                  <h3 className="text-xl font-semibold text-sky-900 mb-2">Address</h3>
                  <p className="text-slate-600">{siteContent.contact.address}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-4xl flex-shrink-0">📧</div>
                <div>
                  <h3 className="text-xl font-semibold text-sky-900 mb-2">Email</h3>
                  <a href="mailto:info@inkconsult.com.np" className="text-sky-600 hover:text-sky-800 font-semibold">
                    {siteContent.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-4xl flex-shrink-0">📱</div>
                <div>
                  <h3 className="text-xl font-semibold text-sky-900 mb-2">Phone</h3>
                  {siteContent.contact.phones.map((phone) => (
                    <a key={phone} href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="text-sky-600 hover:text-sky-800 font-semibold block">
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-4xl flex-shrink-0">🕐</div>
                <div>
                  <h3 className="text-xl font-semibold text-sky-900 mb-2">Working Hours</h3>
                  <p className="text-slate-600">{siteContent.contact.workingHours}</p>
                </div>
              </div>

              <div className="mt-12 p-8 bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl border border-sky-100">
                <h4 className="text-lg font-semibold text-sky-900 mb-4">Follow Us</h4>
                <div className="flex items-center gap-3">
                  <a
                    href={siteContent.contact.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit INK Consult on Facebook"
                    className="rounded-full border border-slate-700 bg-slate-900 p-3 text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a
                    href={siteContent.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit INK Consult on LinkedIn"
                    className="rounded-full border border-slate-700 bg-slate-900 p-3 text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-sky-50 to-blue-50 p-8 rounded-2xl shadow-lg border border-sky-100">
            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-sky-900 mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-3 rounded-lg border-2 border-sky-200 focus:border-sky-500 focus:outline-none transition-colors bg-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-sky-900 mb-2">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-3 rounded-lg border-2 border-sky-200 focus:border-sky-500 focus:outline-none transition-colors bg-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-sky-900 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+977"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-3 rounded-lg border-2 border-sky-200 focus:border-sky-500 focus:outline-none transition-colors bg-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-sky-900 mb-2">Subject *</label>
                  <select
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full p-3 rounded-lg border-2 border-sky-200 focus:border-sky-500 focus:outline-none transition-colors bg-white"
                  >
                    <option value="">Select a topic</option>
                    <option value="water">Water Resources</option>
                    <option value="roads">Road Infrastructure</option>
                    <option value="environment">Environmental Assessment</option>
                    <option value="gis">GIS Solutions</option>
                    <option value="other">Other Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-sky-900 mb-2">Message *</label>
                  <textarea
                    required
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3 rounded-lg border-2 border-sky-200 focus:border-sky-500 focus:outline-none transition-colors bg-white"
                    rows={5}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-sky-700 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105"
                >
                  {submitted ? '✓ Message Sent!' : 'Send Message'}
                </button>

                {submitted && (
                  <div className="p-4 bg-green-100 text-green-800 rounded-lg">
                    Thank you! We'll get back to you soon.
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-bold text-center text-sky-900 mb-12">Find Us</h2>
        </div>
        <div className="w-full px-6">
          <div className="mx-auto w-full rounded-2xl overflow-hidden shadow-lg h-[520px] bg-slate-200">
            <iframe
              title="INK Consult Nepal location"
              src="https://www.google.com/maps?q=INK+CONSULT+PVT+LTD,+Lalitpur+Nepal&z=17&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="mt-4 text-sm text-slate-600 space-y-2">
            <p className="font-semibold text-slate-900">INK CONSULT PVT LTD</p>
            <a href="https://www.google.com/maps/search/?api=1&query=INK+CONSULT+PVT+LTD,+Lalitpur+Nepal" target="_blank" rel="noreferrer" className="text-sky-600 hover:text-sky-800 block">
              Open location in Google Maps
            </a>
            <a href="https://www.google.com/maps/dir/?api=1&destination=27.6844867,85.3293966" target="_blank" rel="noreferrer" className="text-sky-600 hover:text-sky-800 block">
              Get directions
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="text-3xl font-bold text-center text-sky-900 mb-12">Frequently Asked Questions</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="p-6 bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl border border-sky-100">
            <h3 className="font-bold text-sky-900 mb-2 text-lg">What services do you offer?</h3>
            <p className="text-slate-600">We offer comprehensive consulting services including DPRs, feasibility studies, irrigation design, road infrastructure, environmental impact assessment, and GIS solutions.</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl border border-sky-100">
            <h3 className="font-bold text-sky-900 mb-2 text-lg">What is your typical project timeline?</h3>
            <p className="text-slate-600">Project timelines vary based on complexity and scope. Contact us for a customized timeline for your specific project needs.</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl border border-sky-100">
            <h3 className="font-bold text-sky-900 mb-2 text-lg">Do you work with government and private clients?</h3>
            <p className="text-slate-600">Yes, we work with both government agencies and private sector clients across Nepal and neighboring countries.</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl border border-sky-100">
            <h3 className="font-bold text-sky-900 mb-2 text-lg">How can I request a quote?</h3>
            <p className="text-slate-600">Simply fill out the contact form above with your project details, and our team will prepare a customized quote for you.</p>
          </div>
        </div>
      </section>

    </main>
  );
}