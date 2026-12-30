import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';
import { ProjectCategory } from '../types';
import { ASSETS } from '../data/seedData';
import { isValidSafeUrl } from '../lib/config';

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Restaurants',
  'Business',
  'E-commerce',
  'Portfolio',
  'Creative',
  'Landing Pages',
];

export const WorkPage: React.FC = () => {
  const { projects } = useStore();
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');

  const publishedProjects = useMemo(
    () => projects.filter((p) => p.isPublished !== false),
    [projects]
  );

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return publishedProjects;
    return publishedProjects.filter((p) => p.category === activeCategory);
  }, [publishedProjects, activeCategory]);

  return (
    <>
      <PageSEO
        title="Portfolio & Concept Projects"
        description="Explore NEXORA's curated gallery of demo and concept website projects across restaurants, corporate businesses, e-commerce, creative portfolios, and landing pages."
      />

      {/* Header */}
      <section className="border-b border-[#26262B] bg-[#0B0B0D] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C8A97E]">
            Portfolio & Concepts
          </p>
          <h1
            className="mt-4 max-w-3xl font-editorial font-medium leading-[1.06] text-[#F5F0E8]"
            style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)' }}
          >
            Selected Digital Concepts
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B8B1A6]">
            All projects displayed here are original demonstration and concept builds created to
            illustrate design standards, responsive engineering, and industry-specific layouts.
            None represent fabricated client engagements.
          </p>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="mt-10 flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#C8A97E] text-[#0B0B0D]'
                      : 'border border-[#26262B] bg-[#151518] text-[#B8B1A6] hover:border-[#3E3E48] hover:text-[#F5F0E8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="bg-[#111114] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-[#26262B] bg-[#151518] px-6 py-20 text-center">
              <p className="font-editorial text-2xl text-[#F5F0E8]">
                No concept projects in this category yet.
              </p>
              <p className="mt-2 text-sm text-[#B8B1A6]">
                Switch back to all categories or explore our website template library.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="mt-6 rounded-md bg-[#C8A97E] px-5 py-2.5 text-sm font-medium text-[#0B0B0D] hover:bg-[#D9BE97] transition-colors"
              >
                Show All Projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {filtered.map((project, idx) => {
                const safeDemo = isValidSafeUrl(project.liveDemoUrl)
                  ? project.liveDemoUrl
                  : `/work/${project.slug}`;
                const isExternal = safeDemo.startsWith('http');

                return (
                  <Reveal key={project.id} delay={idx * 0.05} className="group">
                    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#26262B] bg-[#151518] transition-colors hover:border-[#3A3A42]">
                      <Link
                        to={`/work/${project.slug}`}
                        className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C1C20]"
                      >
                        <img
                          src={project.thumbnailUrl || ASSETS.heroStudio}
                          alt={`${project.title} preview`}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A8378]">
                            <span className="text-[#C8A97E]">{project.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.isDemoConcept ? 'DEMO / CONCEPT PROJECT' : 'Featured Build'}</span>
                          </div>
                          <h2 className="mt-2.5 font-editorial text-3xl font-medium text-[#F5F0E8]">
                            <Link
                              to={`/work/${project.slug}`}
                              className="hover:text-[#C8A97E] transition-colors"
                            >
                              {project.title}
                            </Link>
                          </h2>
                          <p className="mt-3 text-sm leading-relaxed text-[#B8B1A6]">
                            {project.summary}
                          </p>
                        </div>

                        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#26262B] pt-5">
                          <Link
                            to={`/work/${project.slug}`}
                            className="text-sm text-[#B8B1A6] hover:text-[#F5F0E8] transition-colors"
                          >
                            View Project Details
                          </Link>

                          {isExternal ? (
                            <a
                              href={safeDemo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-md bg-[#C8A97E] px-4 py-2 text-xs font-medium text-[#0B0B0D] hover:bg-[#D9BE97] transition-colors"
                            >
                              <span>View Demo</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <Link
                              to={safeDemo}
                              className="inline-flex items-center gap-1.5 rounded-md bg-[#C8A97E] px-4 py-2 text-xs font-medium text-[#0B0B0D] hover:bg-[#D9BE97] transition-colors"
                            >
                              <span>View Demo</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
