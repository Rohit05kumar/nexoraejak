import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';
import { TemplateVisualCard } from '../components/TemplateVisualCard';
import { useStore } from '../context/StoreContext';
import { TemplateCategoryGroup } from '../types';
import { isValidSafeUrl } from '../lib/config';

const GROUP_FILTERS: Array<'All' | TemplateCategoryGroup> = [
  'All',
  'Restaurant',
  'Business',
  'E-commerce',
  'Personal',
  'Other',
];

export const TemplatesPage: React.FC = () => {
  const { templates } = useStore();
  const [selectedGroup, setSelectedGroup] = useState<'All' | TemplateCategoryGroup>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const activeTemplates = useMemo(() => templates.filter((t) => t.isActive), [templates]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeTemplates.filter((tpl) => {
      const matchesGroup = selectedGroup === 'All' || tpl.categoryGroup === selectedGroup;
      const matchesQuery =
        !q ||
        tpl.name.toLowerCase().includes(q) ||
        tpl.subCategory.toLowerCase().includes(q) ||
        tpl.categoryGroup.toLowerCase().includes(q) ||
        tpl.shortDescription.toLowerCase().includes(q);
      return matchesGroup && matchesQuery;
    });
  }, [activeTemplates, selectedGroup, searchQuery]);

  return (
    <>
      <PageSEO
        title="Website Templates Library"
        description="Browse NEXORA's ready-made website template concepts for restaurants, cafes, corporate firms, real estate, e-commerce stores, portfolios, gyms, travel, and events."
      />

      {/* Header */}
      <section className="border-b border-[#26262B] bg-[#0B0B0D] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C8A97E]">
            Website Template Library
          </p>
          <h1
            className="mt-4 max-w-3xl font-editorial font-medium leading-[1.06] text-[#F5F0E8]"
            style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)' }}
          >
            Choose a Starting Direction Built For Your Industry
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B8B1A6]">
            Browse {activeTemplates.length} distinct interactive website concepts. Open any live
            preview to test the layout across desktop and mobile, then select a design to tailor
            around your brand.
          </p>

          {/* Filter Toolbar */}
          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter templates by category group"
              className="flex flex-wrap items-center gap-2"
            >
              {GROUP_FILTERS.map((group) => {
                const isActive = selectedGroup === group;
                const count =
                  group === 'All'
                    ? activeTemplates.length
                    : activeTemplates.filter((t) => t.categoryGroup === group).length;
                return (
                  <button
                    key={group}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setSelectedGroup(group)}
                    className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#C8A97E] text-[#0B0B0D]'
                        : 'border border-[#26262B] bg-[#151518] text-[#B8B1A6] hover:border-[#3E3E48] hover:text-[#F5F0E8]'
                    }`}
                  >
                    {group} <span className="ml-1 opacity-70 font-mono tabular-nums">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8378]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search e.g. Bakery, Fashion, Gym..."
                aria-label="Search website templates"
                className="min-h-[42px] w-full rounded-md border border-[#26262B] bg-[#151518] pl-10 pr-4 text-sm text-[#F5F0E8] placeholder:text-[#787166] focus:border-[#C8A97E] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Template Grid */}
      <section className="bg-[#111114] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-[#26262B] bg-[#151518] px-6 py-20 text-center">
              <p className="font-editorial text-2xl text-[#F5F0E8]">No templates match your search.</p>
              <p className="mt-2 text-sm text-[#B8B1A6]">
                Try a different keyword or browse all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedGroup('All');
                  setSearchQuery('');
                }}
                className="mt-6 rounded-md bg-[#C8A97E] px-5 py-2.5 text-sm font-medium text-[#0B0B0D] hover:bg-[#D9BE97] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((tpl, idx) => {
                const safePreview = isValidSafeUrl(tpl.previewUrl)
                  ? tpl.previewUrl
                  : `/templates/${tpl.slug}/preview`;
                const isExternal = safePreview.startsWith('http');

                return (
                  <Reveal key={tpl.id} delay={(idx % 3) * 0.05} className="group flex flex-col">
                    <article className="flex h-full flex-col rounded-xl border border-[#26262B] bg-[#151518] p-4 transition-colors hover:border-[#3A3A42]">
                      {isExternal ? (
                        <a href={safePreview} target="_blank" rel="noopener noreferrer" className="block">
                          <TemplateVisualCard template={tpl} />
                        </a>
                      ) : (
                        <Link to={safePreview} className="block">
                          <TemplateVisualCard template={tpl} />
                        </Link>
                      )}

                      <div className="mt-5 flex flex-1 flex-col justify-between px-1 pb-1">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#8A8378]">
                            <span className="text-[#C8A97E]">{tpl.categoryGroup}</span>
                            <span aria-hidden="true">·</span>
                            <span>{tpl.subCategory}</span>
                          </div>
                          <h2 className="mt-1.5 font-editorial text-2xl font-medium text-[#F5F0E8]">
                            {tpl.name}
                          </h2>
                          <p className="mt-2 text-sm leading-relaxed text-[#B8B1A6]">
                            {tpl.shortDescription}
                          </p>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-[#26262B] pt-4">
                          {isExternal ? (
                            <a
                              href={safePreview}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-md border border-[#32323A] px-3 text-xs font-medium text-[#F5F0E8] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors whitespace-nowrap"
                            >
                              <span>Preview Website</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <Link
                              to={safePreview}
                              className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-md border border-[#32323A] px-3 text-xs font-medium text-[#F5F0E8] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors whitespace-nowrap"
                            >
                              <span>Preview Website</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          )}

                          <Link
                            to={`/request-quote?template=${encodeURIComponent(tpl.name)}&service=${encodeURIComponent(
                              tpl.categoryGroup === 'Restaurant'
                                ? 'Restaurant Websites'
                                : tpl.categoryGroup === 'E-commerce'
                                  ? 'E-commerce Websites'
                                  : tpl.categoryGroup === 'Personal'
                                    ? 'Portfolio Websites'
                                    : 'Business Websites'
                            )}`}
                            className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#C8A97E] px-3 text-xs font-medium text-[#0B0B0D] hover:bg-[#D9BE97] transition-colors whitespace-nowrap"
                          >
                            Choose This Design
                          </Link>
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
