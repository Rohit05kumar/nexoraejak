import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';
import { TemplateVisualCard } from '../components/TemplateVisualCard';
import { useStore } from '../context/StoreContext';
import { SERVICES_DATA } from '../data/servicesData';
import { ASSETS } from '../data/seedData';

const WHY_NEXORA = [
  {
    index: '01',
    title: 'Design Rooted In Clarity',
    description:
      'Every layout begins with typographic hierarchy, measured spacing, and purposeful visual contrast—so visitors understand what you offer within seconds.',
  },
  {
    index: '02',
    title: 'Engineered For Every Screen',
    description:
      'Tested thoughtfully for Android phones, tablets, and desktop displays with clean responsive grids, legible forms, and generous touch targets.',
  },
  {
    index: '03',
    title: 'Built Without Bloat',
    description:
      'Hand-crafted React, TypeScript, and modern CSS without fragile plugin chains, slow page builders, or unnecessary visual clutter.',
  },
  {
    index: '04',
    title: 'Honest Scope & Collaboration',
    description:
      'Direct communication from initial brief to launch, transparent project milestones, and a structured handoff you can maintain confidently.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Brief',
    description:
      'We define your business goals, target audience, required pages, and preferred visual direction—or select a starting template concept.',
  },
  {
    step: '02',
    title: 'Interface Architecture',
    description:
      'We structure page hierarchy, typography, color pairings, and mobile layouts before writing production code.',
  },
  {
    step: '03',
    title: 'Development & Integration',
    description:
      'We build responsive pages, interactive flows, validated enquiry forms, SEO metadata, and optional Firebase backend tools.',
  },
  {
    step: '04',
    title: 'Review & Launch',
    description:
      'Every route, button, form, and mobile breakpoint is verified across screen sizes prior to deployment on fast global hosting.',
  },
];

export const HomePage: React.FC = () => {
  const { projects, templates } = useStore();
  const featuredProjects = projects
    .filter((p) => p.isPublished !== false && p.isFeatured)
    .slice(0, 4);
  const activeTemplates = templates.filter((t) => t.isActive);
  const preferredSlugs = ['velour-dining', 'keller-estates', 'atelier-soren', 'krono-audio', 'ironhaus-athletic', 'solstice-journeys'];
  const featuredTemplates = [
    ...preferredSlugs
      .map((s) => activeTemplates.find((t) => t.slug === s))
      .filter((t): t is NonNullable<typeof t> => Boolean(t)),
    ...activeTemplates.filter((t) => !preferredSlugs.includes(t.slug)),
  ].slice(0, 6);

  return (
    <>
      <PageSEO
        title="NEXORA — Design. Develop. Elevate. | Premium Web Agency"
        description="We design and develop bespoke websites, e-commerce storefronts, and digital experiences that help businesses stand out and grow online."
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#26262B] bg-[#0B0B0D]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 pt-14 pb-20 lg:pt-24 lg:pb-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-7">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C8A97E]">
                NEXORA — Design. Develop. Elevate.
              </p>

              <h1
                className="font-editorial font-medium leading-[1.04] tracking-[-0.01em] text-[#F5F0E8]"
                style={{ fontSize: 'clamp(2.75rem, 5.2vw, 4.75rem)' }}
              >
                Your Vision. Our Digital Craft.
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#B8B1A6]">
                We design and develop premium digital experiences that help businesses stand out,
                connect with customers and grow online.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <Link
                  to="/request-quote"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#C8A97E] px-7 py-3 text-sm font-medium text-[#0B0B0D] transition-colors hover:bg-[#D9BE97] whitespace-nowrap"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/work"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md border border-[#32323A] bg-transparent px-7 py-3 text-sm font-medium text-[#F5F0E8] transition-colors hover:border-[#C8A97E] hover:text-[#C8A97E] whitespace-nowrap"
                >
                  <span>Explore Our Work</span>
                </Link>
              </div>
            </div>

            {/* Right Visual Mockup Composition */}
            <div className="lg:col-span-6">
              <div className="relative rounded-xl border border-[#26262B] bg-[#111114] p-3 sm:p-4">
                {/* Browser Frame Header */}
                <div className="mb-3 flex items-center justify-between border-b border-[#26262B] pb-2.5 px-1">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-[#3A3A42]" />
                    <span className="h-2 w-2 rounded-full bg-[#3A3A42]" />
                    <span className="h-2 w-2 rounded-full bg-[#3A3A42]" />
                  </div>
                  <span className="font-mono text-[11px] text-[#8A8378] tracking-wide">
                    nexora-showcase.concept
                  </span>
                  <span className="text-[10px] tracking-[0.12em] uppercase text-[#C8A97E]">
                    Studio Preview
                  </span>
                </div>

                {/* Main Studio Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#151518]">
                  <img
                    src={ASSETS.heroStudio}
                    alt="Minimalist luxury website design displayed on a brushed-black laptop inside a dark architectural studio"
                    referrerPolicy="no-referrer"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                </div>

                {/* Quiet Editorial Strip Below Image */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-[#B8B1A6]">
                  <div className="flex items-center gap-2.5">
                    <span>Business Websites</span>
                    <span aria-hidden="true" className="text-[#4E4A44]">·</span>
                    <span>E-commerce</span>
                    <span aria-hidden="true" className="text-[#4E4A44]">·</span>
                    <span>Custom Apps</span>
                  </div>
                  <Link
                    to="/templates"
                    className="inline-flex items-center gap-1 text-[#C8A97E] hover:text-[#D9BE97] transition-colors"
                  >
                    <span>Browse Templates</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED PROJECTS */}
      <section className="border-b border-[#26262B] bg-[#111114] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-14">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A97E]">
                Selected Concept Work
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium leading-[1.08] text-[#F5F0E8]">
                Crafted Digital Directions
              </h2>
              <p className="text-sm sm:text-base text-[#B8B1A6]">
                Every piece below is an original demonstration concept created to illustrate our
                visual standards across hospitality, corporate, retail, and creative sectors.
              </p>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 border-b border-[#C8A97E] pb-1 text-sm text-[#F5F0E8] hover:text-[#C8A97E] transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <span>View Full Portfolio</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.06} className="group">
                <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#26262B] bg-[#151518] transition-colors duration-300 hover:border-[#3A3A42]">
                  <Link
                    to={`/work/${project.slug}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C1C20]"
                  >
                    <img
                      src={project.thumbnailUrl || ASSETS.heroStudio}
                      alt={`${project.title} — ${project.category} concept project`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#8A8378]">
                        <span className="text-[#C8A97E]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>Demo / Concept Project</span>
                      </div>
                      <h3 className="mt-2.5 font-editorial text-2xl sm:text-3xl font-medium text-[#F5F0E8]">
                        <Link
                          to={`/work/${project.slug}`}
                          className="hover:text-[#C8A97E] transition-colors"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#B8B1A6]">
                        {project.summary}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-[#26262B] pt-4 text-sm">
                      <Link
                        to={`/work/${project.slug}`}
                        className="text-[#B8B1A6] hover:text-[#F5F0E8] transition-colors"
                      >
                        Read Concept Brief
                      </Link>
                      <Link
                        to={project.liveDemoUrl || `/work/${project.slug}`}
                        className="inline-flex items-center gap-1.5 font-medium text-[#C8A97E] hover:text-[#D9BE97] transition-colors"
                      >
                        <span>View Demo</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="border-b border-[#26262B] bg-[#0B0B0D] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-14">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A97E]">
                Capabilities
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium leading-[1.08] text-[#F5F0E8]">
                Tailored Web Disciplines
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border-b border-[#C8A97E] pb-1 text-sm text-[#F5F0E8] hover:text-[#C8A97E] transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <span>Explore All 8 Services</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="divide-y divide-[#26262B] border-y border-[#26262B]">
            {SERVICES_DATA.slice(0, 6).map((service) => (
              <div
                key={service.id}
                className="group grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-center md:gap-8 transition-colors hover:bg-[#111114]/60 px-2 sm:px-4"
              >
                <span className="font-mono text-xs tabular-nums text-[#C8A97E] md:col-span-1">
                  {service.index}
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#F5F0E8] md:col-span-4 group-hover:text-[#C8A97E] transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#B8B1A6] md:col-span-5">
                  {service.shortDescription}
                </p>
                <div className="md:col-span-2 md:text-right">
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-sm text-[#F5F0E8] hover:text-[#C8A97E] transition-colors"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE NEXORA + PROCESS */}
      <section className="border-b border-[#26262B] bg-[#111114] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            {/* Why Choose */}
            <div className="lg:col-span-6 space-y-10">
              <Reveal className="space-y-3">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A97E]">
                  Standards
                </p>
                <h2 className="font-editorial text-4xl sm:text-5xl font-medium leading-[1.08] text-[#F5F0E8]">
                  Why Businesses Work With NEXORA
                </h2>
              </Reveal>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                {WHY_NEXORA.map((item) => (
                  <Reveal key={item.index} className="space-y-2.5 border-t border-[#26262B] pt-5">
                    <span className="font-mono text-xs tabular-nums text-[#C8A97E]">
                      {item.index}
                    </span>
                    <h3 className="font-editorial text-2xl font-medium text-[#F5F0E8]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#B8B1A6]">{item.description}</p>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Process */}
            <div className="lg:col-span-6 space-y-10 lg:border-l lg:border-[#26262B] lg:pl-14">
              <Reveal className="space-y-3">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A97E]">
                  Workflow
                </p>
                <h2 className="font-editorial text-4xl sm:text-5xl font-medium leading-[1.08] text-[#F5F0E8]">
                  Our Development Process
                </h2>
              </Reveal>

              <ol className="divide-y divide-[#26262B] border-y border-[#26262B]">
                {PROCESS_STEPS.map((phase) => (
                  <li key={phase.step} className="flex gap-5 py-6">
                    <span className="font-mono text-xs tabular-nums text-[#C8A97E] pt-1 shrink-0">
                      {phase.step}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="font-editorial text-2xl font-medium text-[#F5F0E8]">
                        {phase.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#B8B1A6]">{phase.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED TEMPLATES */}
      <section className="border-b border-[#26262B] bg-[#0B0B0D] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-14">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A97E]">
                Template Library
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium leading-[1.08] text-[#F5F0E8]">
                Ready-Made Website Concepts
              </h2>
              <p className="text-sm sm:text-base text-[#B8B1A6]">
                Explore working demonstrations built for restaurants, businesses, online stores,
                and independent professionals. Choose a direction to start faster.
              </p>
            </div>
            <Link
              to="/templates"
              className="inline-flex items-center gap-2 border-b border-[#C8A97E] pb-1 text-sm text-[#F5F0E8] hover:text-[#C8A97E] transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <span>Browse All {templates.filter((t) => t.isActive).length} Templates</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {featuredTemplates.map((tpl) => (
              <Reveal key={tpl.id} className="group flex flex-col">
                <Link to={tpl.previewUrl} className="block">
                  <TemplateVisualCard template={tpl} />
                </Link>
                <div className="mt-5 flex flex-1 flex-col justify-between space-y-4">
                  <div>
                    <p className="text-xs text-[#8A8378]">
                      <span className="text-[#C8A97E]">{tpl.categoryGroup}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{tpl.subCategory}</span>
                    </p>
                    <h3 className="mt-1.5 font-editorial text-2xl font-medium text-[#F5F0E8]">
                      {tpl.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#B8B1A6]">
                      {tpl.shortDescription}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 pt-2 text-sm">
                    <Link
                      to={tpl.previewUrl}
                      className="text-[#F5F0E8] underline decoration-[#3A3A42] underline-offset-4 hover:decoration-[#C8A97E] hover:text-[#C8A97E] transition-colors"
                    >
                      Preview Website
                    </Link>
                    <Link
                      to={`/request-quote?template=${encodeURIComponent(tpl.name)}`}
                      className="text-[#C8A97E] hover:text-[#D9BE97] transition-colors"
                    >
                      Choose Design →
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CLIENT ENQUIRY CTA */}
      <section className="bg-[#111114] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal className="rounded-xl border border-[#26262B] bg-[#151518] px-6 py-14 sm:px-12 sm:py-20 text-center">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C8A97E]">
              Begin A Conversation
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] text-[#F5F0E8]">
              Ready to Build a Stronger Digital Presence?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#B8B1A6]">
              Share your business goals, preferred template direction, and approximate budget. We
              respond with clear next steps and a realistic project scope.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/request-quote"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#C8A97E] px-8 py-3 text-sm font-medium text-[#0B0B0D] hover:bg-[#D9BE97] transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-md border border-[#32323A] px-8 py-3 text-sm font-medium text-[#F5F0E8] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors"
              >
                Contact Studio
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
