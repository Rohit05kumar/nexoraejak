import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { useStore } from '../context/StoreContext';
import { ASSETS } from '../data/seedData';
import { isValidSafeUrl } from '../lib/config';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { projects } = useStore();
  const publishedProjects = projects.filter((p) => p.isPublished !== false);
  const project = publishedProjects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 py-28 text-center">
        <PageSEO title="Project Not Found" description="The requested portfolio project could not be found." />
        <h1 className="font-editorial text-4xl text-[#F5F0E8]">Project not found</h1>
        <p className="mt-3 text-sm text-[#B8B1A6]">
          This project may have been removed or renamed.
        </p>
        <Link
          to="/work"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#C8A97E] px-6 py-3 text-sm font-medium text-[#0B0B0D] hover:bg-[#D9BE97] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
      </section>
    );
  }

  const related = publishedProjects.filter((p) => p.id !== project.id).slice(0, 2);
  const safeDemo = isValidSafeUrl(project.liveDemoUrl) ? project.liveDemoUrl : '';
  const isExternal = safeDemo.startsWith('http');

  return (
    <>
      <PageSEO
        title={`${project.title} — ${project.category} Concept`}
        description={project.summary}
      />

      <section className="border-b border-[#26262B] bg-[#0B0B0D] py-12 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#B8B1A6] hover:text-[#C8A97E] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A8378]">
                <span className="text-[#C8A97E] uppercase tracking-[0.14em]">
                  {project.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.isDemoConcept ? 'DEMO / CONCEPT PROJECT' : 'Portfolio Project'}</span>
              </div>
              <h1
                className="font-editorial font-medium leading-[1.06] text-[#F5F0E8]"
                style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)' }}
              >
                {project.title}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#B8B1A6]">
                {project.summary}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              {safeDemo && (
                isExternal ? (
                  <a
                    href={safeDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C8A97E] px-6 text-sm font-medium text-[#0B0B0D] hover:bg-[#D9BE97] transition-colors"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    to={safeDemo}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C8A97E] px-6 text-sm font-medium text-[#0B0B0D] hover:bg-[#D9BE97] transition-colors"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )
              )}
              <Link
                to={`/request-quote?template=${encodeURIComponent(project.title)}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#32323A] px-6 text-sm font-medium text-[#F5F0E8] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors"
              >
                <span>Build Something Similar</span>
              </Link>
            </div>
          </div>

          {/* Large Showcase Image */}
          <div className="mt-12 overflow-hidden rounded-xl border border-[#26262B] bg-[#151518] aspect-[16/9]">
            <img
              src={project.thumbnailUrl || ASSETS.heroStudio}
              alt={`${project.title} full showcase`}
              referrerPolicy="no-referrer"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Details Body */}
      <section className="border-b border-[#26262B] bg-[#111114] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A97E]">
                Concept Overview
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#F5F0E8]">
                Design & Structural Intent
              </h2>
              <p className="text-base leading-relaxed text-[#D6CFC5]">{project.description}</p>
              {project.isDemoConcept && (
                <p className="rounded-lg border border-[#26262B] bg-[#151518] p-4 text-xs leading-relaxed text-[#B8B1A6]">
                  Disclosure: This is an original demonstration concept created by NEXORA to
                  showcase interface craft and functionality. The business name and sample content
                  are illustrative and do not represent a real commercial client.
                </p>
              )}
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-[#26262B] lg:pl-12 space-y-6">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A97E]">
                Key Features Demonstrated
              </p>
              <ul className="space-y-3.5">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm text-[#D6CFC5]">
                    <Check className="h-4 w-4 text-[#C8A97E] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-[#26262B]">
                <Link
                  to={`/request-quote?template=${encodeURIComponent(project.title)}`}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#C8A97E] px-6 text-sm font-medium text-[#0B0B0D] hover:bg-[#D9BE97] transition-colors"
                >
                  <span>Request a Quote For This Style</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Concepts */}
      {related.length > 0 && (
        <section className="bg-[#0B0B0D] py-16 lg:py-24">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#F5F0E8] mb-10">
              More Concept Work
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/work/${item.slug}`}
                  className="group block overflow-hidden rounded-xl border border-[#26262B] bg-[#111114] transition-colors hover:border-[#3A3A42]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#151518]">
                    <img
                      src={item.thumbnailUrl || ASSETS.heroStudio}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-[#C8A97E]">{item.category} · Demo Concept</p>
                    <h3 className="mt-1.5 font-editorial text-2xl font-medium text-[#F5F0E8] group-hover:text-[#C8A97E] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
