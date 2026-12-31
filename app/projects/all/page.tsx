import Link from "next/link";
import Header from "../../components/Header";

const projects = [
  {
    title: "Shankhamul Office Plaza",
    category: "Civil Works",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    location: "Lalitpur",
  },
  {
    title: "Bhaktapur River Training",
    category: "River Management",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80",
    location: "Bhaktapur",
  },
  {
    title: "Kathmandu Green Bridge",
    category: "Infrastructure",
    image: "/photos/46a.jpg",
    location: "Kathmandu",
  },
  {
    title: "Urban Water Supply Upgrade",
    category: "Water Resources",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
    location: "Pokhara",
  },
  {
    title: "Sankhu Residential Complex",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    location: "Sankhu",
  },
  {
    title: "Solar Lift Irrigation Pilot",
    category: "Renewable Energy",
    image: "/image/20250525_120936.jpg",
    location: "Myagdi",
  },
  {
    title: "Dudhkoshi Dam Feasibility",
    category: "Irrigation",
    image: "/photos/Water%20resources.jpeg",
    location: "Sindhupalchowk",
  },
  {
    title: "Environmental Impact Study",
    category: "Environmental",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    location: "Chitwan",
  },
  {
    title: "Ring Road Water Network",
    category: "Water Resources",
    image: "/photos/top.jpg",
    location: "Kathmandu",
  },
  {
    title: "Terai Road Rehabilitation",
    category: "Roads",
    image: "/image/top.jpg",
    location: "Terai",
  },
  {
    title: "GIS Mapping for Agriculture",
    category: "GIS",
    image: "/photos/46b.jpg",
    location: "Lalitpur",
  },
  {
    title: "Urban Drainage Improvement",
    category: "Infrastructure",
    image: "/image/20250526_074904.jpg",
    location: "Biratnagar",
  },
];

export default function AllProjectsPage() {
  return (
    <main className="bg-[#f6f8fb] text-slate-950">
      <Header />

      <section className="bg-gradient-to-br from-sky-50 to-blue-50 py-10">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-6">
          <h1 className="mb-2 text-3xl font-bold text-sky-900 sm:text-4xl">All Projects</h1>
          <p className="mx-auto max-w-3xl text-sm text-slate-700 sm:text-base">
            A full portfolio of 12 project showcases with images and details, ready for your edits.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="h-44 overflow-hidden bg-slate-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <span className="inline-flex rounded-full bg-sky-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-sky-700">
                  {project.category}
                </span>
                <h2 className="mt-3 text-lg font-semibold text-slate-900">{project.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{project.location}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900">Project details</span>
                  <span className="text-slate-500">→</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
