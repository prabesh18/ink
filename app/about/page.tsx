import Header from "../components/Header";

export default function AboutPage() {
  return (
    <main className="bg-[#f6f8fb] text-slate-950">
      <Header />
      <section id="about" className="bg-sky-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">About INK Consult Pvt. Ltd.</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              A trusted partner in engineering solutions for resilient communities.
            </h1>
            <p className="mt-4 text-sm leading-6 text-slate-200 sm:text-base sm:leading-7">
              Established in 2017 under the Company Act of Nepal, INK Consult is a reputable engineering consulting firm known for its professional excellence, strong ethical foundation, and sense of responsibility toward clients and communities. The firm has consistently delivered high-quality services to government agencies and development partners, building a track record of reliable and results-driven project delivery.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
        <div className="grid items-start gap-5 lg:grid-cols-[1.25fr_0.95fr]">
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-2xl font-semibold text-slate-950">What We Do</h2>
              <p className="mt-3 text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">
                INK Consult specializes in end-to-end water resources consulting. Our services span Irrigation and Agriculture Development, Water Resources Conservation, Groundwater Studies, Flood Management, River Training, Watershed Management, and Environmental Studies. We combine technical rigour with local insight to ensure every design is practical, sustainable, and responsive to the community it serves.
              </p>
              <h2 className="mt-6 text-2xl font-semibold text-slate-950">Our Team</h2>
              <p className="mt-3 text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">
                The firm currently employs 18 full-time professionals and engages a pool of highly experienced specialists on a project basis. This multidisciplinary team blends technical expertise with innovative thinking so INK Consult can deliver tailored solutions for each unique project challenge.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-2xl font-semibold text-slate-950">Notable Assignments</h2>
              <div className="mt-4 space-y-3 text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">
                <p>Over the years, INK Consult has successfully delivered several high-impact assignments that demonstrate our commitment to sustainable water resource management and resilient development across Nepal.</p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>Sustainable agricultural development through rehabilitation and modernization of the Chandra Nahar irrigation system in Saptari.</li>
                  <li>Design of environmentally friendly earthen storage dams in Dang, Gorkha, and southern Lalitpur for irrigation and water conservation.</li>
                  <li>Comprehensive watershed management planning for the environmentally sensitive Kulekhani Reservoir.</li>
                  <li>Flood risk assessment and mitigation planning for vulnerable communities in Makawanpur and Chitwan.</li>
                </ul>
                <p>These projects reflect our focus on tackling critical water resource challenges while advancing sustainable development, climate resilience, and community wellbeing.</p>
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:sticky lg:top-20">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <img
                src="/photos/Water%20resources.jpeg"
                alt="Engineering project image for INK Consult"
                className="h-52 w-full object-cover sm:h-60"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Quick Facts</p>
                <div className="mt-4 space-y-4">
                  <div>
                    <p className="text-2xl font-semibold text-slate-950">18</p>
                    <p className="mt-1 text-sm text-slate-600">Full-time professionals</p>
                  </div>
                  <div>
                    <p className="text-2xl font-semibold text-slate-950">55+</p>
                    <p className="mt-1 text-sm text-slate-600">High-impact projects delivered</p>
                  </div>
                  <div>
                    <p className="text-2xl font-semibold text-slate-950">98%</p>
                    <p className="mt-1 text-sm text-slate-600">Committed to client satisfaction</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Focus Areas</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
                  <li>Irrigation and agriculture development</li>
                  <li>Water resources conservation</li>
                  <li>Groundwater studies and flood management</li>
                  <li>River training and watershed planning</li>
                  <li>Environmental and feasibility studies</li>
                </ul>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-950 p-5 text-white shadow-sm sm:p-6">
              <h2 className="text-2xl font-semibold">Why INK Consult?</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
                We deliver ethical, practical engineering services built on local knowledge, strong governance, and a commitment to sustainable results. Our work is focused on real-world benefits for communities, ecosystems, and development partners across Nepal.
              </p>
              <div className="mt-4 space-y-2 text-sm text-slate-200">
                <p><span className="font-semibold text-white">Deep technical expertise</span> in water resources, environment, and infrastructure.</p>
                <p><span className="font-semibold text-white">Trusted delivery</span> by government agencies and development partners.</p>
                <p><span className="font-semibold text-white">Sustainable impact</span> through careful planning and community-sensitive design.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-slate-900 py-10 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-5 rounded-2xl bg-slate-950 p-5 shadow-md sm:p-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="text-2xl font-semibold sm:text-3xl">Ready to work with INK Consult?</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
                Contact us for irrigation, water resources, roads, environmental studies, GIS, DPRs, feasibility studies, and construction supervision.
              </p>
            </div>
            <div className="space-y-3">
              <a href="mailto:info@inkconsult.com.np" className="btn-primary w-full text-center">
                Email Us
              </a>
              <a href="tel:+9779702614971" className="btn-secondary w-full text-center">
                +977-9702614971
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
