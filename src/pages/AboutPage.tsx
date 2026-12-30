import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';
import { ASSETS } from '../data/seedData';

const PRINCIPLES = [
  {
    index: '01',
    title: 'Design Philosophy',
    body: 'Restraint outperforms decoration. We rely on clean proportions, expressive yet legible typography, calm surface contrast, and generous whitespace so every brand presents itself with quiet confidence.',
  },
  {
    index: '02',
    title: 'Development Approach',
    body: 'We engineer sites with modern React, TypeScript, and semantic HTML—avoiding bloated page builders and fragile third-party plugin stacks. Pages stay fast, accessible, and maintainable as your business grows.',
  },
  {
    index: '03',
    title: 'Focus on Quality',
    body: 'Every layout is checked across mobile and desktop widths, with careful attention to contrast ratios, image cropping, keyboard focus states, form validation, and direct URL navigation.',
  },
  {
    index: '04',
    title: 'Client Collaboration',
    body: 'You stay informed at every milestone. Whether we are tailoring one of our template concepts or designing from a blank canvas, scope, pricing expectations, and review rounds remain direct and transparent.',
  },
];

const WORKFLOW = [
  {
    step: 'Phase 01',
    title: 'Scope & Direction',
    body: 'We review your business objectives, page structure, content readiness, and preferred aesthetic direction before committing to a build schedule.',
  },
  {
    step: 'Phase 02',
    title: 'Design & Prototyping',
    body: 'We establish visual hierarchy, typography, and layout rhythm so desktop and mobile experiences feel cohesive from the start.',
  },
  {
    step: 'Phase 03',
    title: 'Engineering & Testing',
    body: 'Responsive components, validated enquiry forms, SEO metadata, and any database integrations are built and tested across viewport sizes.',
  },
  {
    step: 'Phase 04',
    title: 'Deployment & Support',
    body: 'We deploy the finished site cleanly, confirm routing and forms work in production, and hand over clear documentation.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <>
      <PageSEO
        title="About NEXORA — Digital Experiences, Built With Purpose"
        description="Learn about NEXORA's design philosophy, engineering standards, client collaboration approach, and development workflow."
      />

      {/* Editorial Hero */}
      <section className="border-b border-[#26262B] bg-[#0B0B0D] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C8A97E]">
                About NEXORA
              </p>
              <h1
                className="font-editorial font-medium leading-[1.06] text-[#F5F0E8]"
                style={{ fontSize: 'clamp(2.6rem, 4.8vw, 4.25rem)' }}
              >
                Digital Experiences, Built With Purpose.
              </h1>
              <p className="text-base leading-relaxed text-[#B8B1A6]">
                NEXORA is a web development agency focused on helping businesses, founders, and
                independent brands establish a credible, high-craft presence online. We combine
                editorial design sensibility with reliable modern frontend and full-stack
                engineering.
              </p>
              <p className="text-sm leading-relaxed text-[#8A8378]">
                Rather than inventing inflated metrics or template promises, we let our craft,
                interactive concept library, and disciplined engineering standards speak directly.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#26262B] bg-[#151518] aspect-[4/3]">
                <img
                  src={ASSETS.corporateArch}
                  alt="Minimalist architectural interior representing precision and structural clarity"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="border-b border-[#26262B] bg-[#111114] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-14 space-y-3">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A97E]">
              How We Work
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#F5F0E8]">
              Principles Behind Every Build
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {PRINCIPLES.map((item) => (
              <Reveal
                key={item.index}
                className="rounded-xl border border-[#26262B] bg-[#151518] p-8 space-y-3"
              >
                <span className="font-mono text-xs tabular-nums text-[#C8A97E]">{item.index}</span>
                <h3 className="font-editorial text-3xl font-medium text-[#F5F0E8]">{item.title}</h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#B8B1A6]">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="border-b border-[#26262B] bg-[#0B0B0D] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-14 space-y-3">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A97E]">
              Project Workflow
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#F5F0E8]">
              From Initial Brief to Launch
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW.map((stage) => (
              <Reveal key={stage.step} className="border-t border-[#26262B] pt-6 space-y-3">
                <span className="font-mono text-xs text-[#C8A97E]">{stage.step}</span>
                <h3 className="font-editorial text-2xl font-medium text-[#F5F0E8]">
                  {stage.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#B8B1A6]">{stage.body}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-[#26262B] pt-10">
            <div>
              <h3 className="font-editorial text-3xl font-medium text-[#F5F0E8]">
                Have a project in mind?
              </h3>
              <p className="mt-1 text-sm text-[#B8B1A6]">
                Start with a concept template or request a tailored quote.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/templates"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#32323A] px-6 text-sm text-[#F5F0E8] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors"
              >
                Explore Templates
              </Link>
              <Link
                to="/request-quote"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#C8A97E] px-6 text-sm font-medium text-[#0B0B0D] hover:bg-[#D9BE97] transition-colors"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
