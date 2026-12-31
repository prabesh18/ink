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
    <main className="bg-[#f6f8fb] text-slate-950">
      <Header />

      <section className="bg-gradient-to-br from-sky-50 to-blue-50 py-10">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-6">
          <h1 className="mb-2 text-3xl font-bold text-sky-900 sm:text-4xl">Our Services</h1>
          <p className="mx-auto max-w-3xl text-sm text-slate-700 sm:text-base">Comprehensive engineering solutions delivered by experienced professionals</p>
        </div>
      </section>

      <section id="main-services" className="mx-auto max-w-7xl px-5 py-8 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-3">
          {mainServices.map((service, idx) => (
            <div key={idx} className="flex flex-col rounded-xl border border-sky-50 bg-white p-5 shadow-sm transition-all hover:shadow-md">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 p-2 shadow-sm">
                <img src={service.iconSrc} alt={service.iconAlt} className="h-7 w-7 object-contain" />
              </div>
              <h2 className="mb-2 text-xl font-bold text-sky-900">{service.title}</h2>
              {service.intro ? <p className="mb-2 text-sm font-semibold text-sky-700">{service.intro}</p> : null}
              <div className="space-y-2 text-sm leading-6 text-slate-600">
                {service.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              {service.highlights.length > 0 ? (
                <div className="mt-4 space-y-1.5">
                  <p className="text-sm font-semibold text-sky-700">{service.bulletTitle ?? "Key Areas:"}</p>
                  <ul className="space-y-1.5">
                    {service.highlights.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="mt-0.5 text-sky-600">✓</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {service.closing ? <p className="mt-4 text-sm italic text-slate-600">{service.closing}</p> : null}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-8">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <h2 className="mb-5 text-center text-2xl font-bold text-sky-900 sm:text-3xl">Our Specializations</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {specializations.map((spec, idx) => (
              <div key={idx} className="rounded-xl border border-sky-100 bg-white p-5 shadow-sm transition-all hover:shadow-md">
                <img src={spec.iconSrc} alt={spec.iconAlt} className="mb-3 h-10 w-10" />
                <h3 className="mb-1 text-lg font-bold text-sky-900">{spec.title}</h3>
                <p className="text-sm text-slate-600">{spec.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-6">
        <h2 className="mb-5 text-center text-2xl font-bold text-sky-900 sm:text-3xl">Why Choose INK Consult?</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-white p-4 text-center shadow-sm">
            <div className="mb-2 text-3xl">🏆</div>
            <h3 className="mb-1 text-base font-bold text-sky-900">Experienced Team</h3>
            <p className="text-sm text-slate-600">15+ years of expertise in infrastructure projects</p>
          </div>
          <div className="rounded-xl bg-white p-4 text-center shadow-sm">
            <div className="mb-2 text-3xl">✅</div>
            <h3 className="mb-1 text-base font-bold text-sky-900">Quality Assurance</h3>
            <p className="text-sm text-slate-600">Rigorous quality standards and compliance</p>
          </div>
          <div className="rounded-xl bg-white p-4 text-center shadow-sm">
            <div className="mb-2 text-3xl">⏱️</div>
            <h3 className="mb-1 text-base font-bold text-sky-900">Timely Delivery</h3>
            <p className="text-sm text-slate-600">Projects completed on schedule</p>
          </div>
          <div className="rounded-xl bg-white p-4 text-center shadow-sm">
            <div className="mb-2 text-3xl">💰</div>
            <h3 className="mb-1 text-base font-bold text-sky-900">Cost Effective</h3>
            <p className="text-sm text-slate-600">Competitive pricing with maximum value</p>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-sky-700 to-cyan-600 py-10 text-white">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-6">
          <h2 className="mb-2 text-2xl font-bold sm:text-3xl">Ready to Start Your Project?</h2>
          <p className="mb-4 text-sm sm:text-base">Contact us today for a consultation</p>
          <a href="/#contact" className="inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-sky-700 transition-all hover:bg-sky-50">Get in Touch</a>
        </div>
      </section>
    </main>
  );
}
