import Link from 'next/link';
import Header from '../../components/Header';
import { getProjectBySlug } from '@/lib/projects-json';

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <main className="bg-white text-slate-950">
        <Header />
        <div className="mx-auto max-w-4xl p-8">
          <h1 className="text-2xl font-bold">Project not found</h1>
          <p className="mt-4">We couldn't find the project you're looking for.</p>
          <Link href="/projects" className="mt-6 inline-block text-sky-600 hover:text-sky-700">
            ← Back to projects
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#f6f8fb] text-slate-950">
      <Header />
      <div className="mx-auto max-w-5xl px-5 py-6 sm:px-6">
        {/* Navigation */}
        <div className="mb-5 flex items-center gap-3">
          <Link 
            href="/projects" 
            className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1.5 text-sm font-medium text-sky-600 transition hover:bg-sky-100"
          >
            ← Back to projects
          </Link>
        </div>

        {/* Header Section */}
        <div className="mb-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1.5">
            <span className="text-sm font-semibold text-sky-700">{project.category}</span>
            <span className="text-sky-300">•</span>
            <span className="text-sm text-sky-600">{project.year}</span>
          </div>
          <h1 className="mb-2 text-2xl font-bold text-slate-900 sm:text-3xl">{project.title}</h1>
          <p className="text-sm text-slate-600 sm:text-base">{project.shortDescription}</p>
        </div>

        {/* Key Information Grid */}
        {(project.client || project.location || project.duration) && (
          <div className="mb-6 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-3">
            {project.client && (
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">Client</p>
                <p className="text-slate-900 font-semibold mt-1">{project.client}</p>
              </div>
            )}
            {project.location && (
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">Location</p>
                <p className="text-slate-900 font-semibold mt-1">{project.location}</p>
              </div>
            )}
            {project.duration && (
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">Duration</p>
                <p className="text-slate-900 font-semibold mt-1">{project.duration}</p>
              </div>
            )}
          </div>
        )}

        {/* Images Section - 2 Images */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="overflow-hidden rounded-xl shadow-sm">
            <img 
              src={project.image} 
              alt={`${project.title} - Image 1`} 
              className="h-52 w-full object-cover transition-transform duration-300 hover:scale-105 sm:h-60"
            />
          </div>
          {project.secondImage && (
            <div className="overflow-hidden rounded-xl shadow-sm">
              <img 
                src={project.secondImage} 
                alt={`${project.title} - Image 2`} 
                className="h-52 w-full object-cover transition-transform duration-300 hover:scale-105 sm:h-60"
              />
            </div>
          )}
        </div>

        {/* Overview Section */}
        <section className="mb-6 border-b border-slate-200 pb-6">
          <h2 className="mb-2 text-xl font-bold text-slate-900">Project Overview</h2>
          <p className="text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">{project.fullDescription}</p>
        </section>

        {/* Scope Section */}
        {project.scope && (
          <section className="mb-6 border-b border-slate-200 pb-6">
            <h2 className="mb-2 text-xl font-bold text-slate-900">Scope of Work</h2>
            <p className="text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">{project.scope}</p>
          </section>
        )}

        {/* Objectives Section */}
        {project.objectives && project.objectives.length > 0 && (
          <section className="mb-6 border-b border-slate-200 pb-6">
            <h2 className="mb-3 text-xl font-bold text-slate-900">Project Objectives</h2>
            <ul className="space-y-2">
              {project.objectives.map((objective, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="mt-0.5 flex-shrink-0 font-bold text-sky-600">→</span>
                  <span className="text-sm leading-6 text-slate-700 sm:text-base">{objective}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Back Button */}
        <div className="mt-6">
          <Link 
            href="/projects" 
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 transition hover:text-sky-700"
          >
            ← Back to all projects
          </Link>
        </div>
      </div>
    </main>
  );
}
