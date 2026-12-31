import Header from "../components/Header";

export default function Services() {
  const mainServices = [
    {
      title: "Consulting Services",
      iconSrc: "/icons/briefcase.svg",
      iconAlt: "Consulting services icon",
      paragraphs: [
        "We offer comprehensive consulting services delivered by a professional multi-disciplinary team with expertise across sectors including irrigation, water supply, natural resources, natural hazards, road infrastructures, building construction, and more.",
        "Our approach ensures high-quality standards through rigorous quality assurance processes, guaranteeing timely delivery of all projects. We emphasize continuous client support by providing after-term feedback and ongoing assistance, fostering lasting relationships and project success.",
        "Our team's diverse expertise enables holistic problem-solving and integrated solutions tailored to complex engineering and infrastructure challenges, ensuring efficient and sustainable outcomes across all sectors."
      ],
      highlights: [
        "Feasibility Studies",
        "Detailed Project Reports (DPR)",
        "Environmental Assessment",
        "Engineering Design & Survey"
      ]
    },
    {
      title: "Training and Skill Development",
      iconSrc: "/icons/book.svg",
      iconAlt: "Training services icon",
      intro: "Empowering Your Team for Tomorrow's Challenges",
      paragraphs: [
        "At Ink Consult, we believe that knowledge is the most critical infrastructure. Beyond designing solutions, we are committed to building capacity. Our Training and Skill Development service is designed to equip professionals, organizations, and communities with the expertise needed to excel in a rapidly evolving technical landscape.",
        "Leveraging the vast practical experience of our multi-disciplinary team, we transform complex engineering concepts into actionable knowledge."
      ],
      bulletTitle: "What We Offer",
      highlights: [
        "Technical Workshops & Certifications",
        "Customized Corporate Training",
        "Safety and Compliance Training",
        "Project Management Excellence",
        "Community & Stakeholder Engagement Workshops"
      ],
      closing: "Invest in your greatest asset: your people. Contact us to develop a custom training program that meets your unique needs and elevates your team's capabilities."
    },
    {
      title: "Research and Innovation",
      iconSrc: "/icons/lab.svg",
      iconAlt: "Research and innovation icon",
      paragraphs: [
        "Engineering is a constantly evolving discipline that thrives on inquiry, exploration, and real-world application. At INK Consult Pvt. Ltd., we believe that no solution is complete without a strong research backbone, because every project presents new questions about context, environment, and future risks and opportunities.",
        "Our engineers, planners, and specialists apply a parallel research framework across many of our consulting assignments, integrating literature review, data analysis, field evidence, and advanced modelling into the project lifecycle. This ensures that our solutions are technically robust, locally appropriate, and forward-looking.",
        "Through this research-driven approach, INK Consult ensures that each project moves beyond routine design to become an evidence-based, context-sensitive, and future-ready solution."
      ],
      bulletTitle: "Current focus areas",
      highlights: [
        "River training and flood protection design",
        "Hydrological and hydraulic analysis for bridges, dams, barrages, and hydropower",
        "Pumping and irrigation system design",
        "Integrated watershed and catchment management",
        "Environmental assessments and management planning"
      ]
    },
  ];

  const specializations = [
    { title: "Water Resources", iconSrc: "/icons/water-drop.svg", iconAlt: "Water resources icon", description: "Irrigation systems, dams, water supply networks" },
    { title: "Road Infrastructure", iconSrc: "/icons/road.svg", iconAlt: "Road infrastructure icon", description: "Highway design, maintenance, construction supervision" },
    { title: "Environmental Management", iconSrc: "/icons/leaf.svg", iconAlt: "Environmental management icon", description: "EIA, IEE, environmental monitoring" },
    { title: "GIS & Mapping", iconSrc: "/icons/map.svg", iconAlt: "GIS mapping icon", description: "Geospatial analysis, digital mapping, data management" },
    { title: "Construction Supervision", iconSrc: "/icons/helmet.svg", iconAlt: "Construction supervision icon", description: "Quality assurance, project management, site supervision" },
    { title: "Feasibility Studies", iconSrc: "/icons/chart.svg", iconAlt: "Feasibility studies icon", description: "Technical and financial assessment of projects" },
  ];

  return (
    <main className="bg-white text-slate-950">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 to-blue-50 py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-4xl font-bold text-sky-900 mb-4">Our Services</h1>
          <p className="text-xl text-slate-700 max-w-3xl mx-auto">Comprehensive engineering solutions delivered by experienced professionals</p>
        </div>
      </section>

      {/* Main Services */}
      <section id="main-services" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-8 lg:grid-cols-3">
          {mainServices.map((service, idx) => (
            <div key={idx} className="flex flex-col rounded-2xl border border-sky-50 bg-white p-8 shadow-lg transition-all hover:shadow-2xl">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 p-3 shadow-sm">
                <img src={service.iconSrc} alt={service.iconAlt} className="h-10 w-10 object-contain" />
              </div>
              <h2 className="mb-3 text-2xl font-bold text-sky-900">{service.title}</h2>
              {service.intro ? <p className="mb-3 text-base font-semibold text-sky-700">{service.intro}</p> : null}
              <div className="space-y-3 text-sm leading-7 text-slate-600">
                {service.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              {service.highlights.length > 0 ? (
                <div className="mt-6 space-y-2">
                  <p className="text-sm font-semibold text-sky-700">{service.bulletTitle ?? "Key Areas:"}</p>
                  <ul className="space-y-2">
                    {service.highlights.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="mt-1 text-sky-600">✓</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {service.closing ? <p className="mt-6 text-sm italic text-slate-600">{service.closing}</p> : null}
            </div>
          ))}
        </div>
      </section>

      {/* Specializations */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-4xl font-bold text-center text-sky-900 mb-12">Our Specializations</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specializations.map((spec, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all border border-sky-100 transform hover:scale-105">
                <img src={spec.iconSrc} alt={spec.iconAlt} className="h-16 w-16 mb-4" />
                <h3 className="text-xl font-bold text-sky-900 mb-2">{spec.title}</h3>
                <p className="text-slate-600">{spec.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="text-4xl font-bold text-center text-sky-900 mb-12">Why Choose INK Consult?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-5xl mb-4">🏆</div>
            <h3 className="text-xl font-bold text-sky-900 mb-2">Experienced Team</h3>
            <p className="text-slate-600">15+ years of expertise in infrastructure projects</p>
          </div>
          <div className="text-center">
            <div className="text-5xl mb-4">✅</div>
            <h3 className="text-xl font-bold text-sky-900 mb-2">Quality Assurance</h3>
            <p className="text-slate-600">Rigorous quality standards and compliance</p>
          </div>
          <div className="text-center">
            <div className="text-5xl mb-4">⏱️</div>
            <h3 className="text-xl font-bold text-sky-900 mb-2">Timely Delivery</h3>
            <p className="text-slate-600">Projects completed on schedule</p>
          </div>
          <div className="text-center">
            <div className="text-5xl mb-4">💰</div>
            <h3 className="text-xl font-bold text-sky-900 mb-2">Cost Effective</h3>
            <p className="text-slate-600">Competitive pricing with maximum value</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-sky-700 to-cyan-600 text-white py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8">Contact us today for a consultation</p>
          <a href="/#contact" className="inline-block px-8 py-3 bg-white text-sky-700 rounded-lg font-semibold hover:bg-sky-50 transition-all">Get in Touch</a>
        </div>
      </section>

    </main>
  );
}