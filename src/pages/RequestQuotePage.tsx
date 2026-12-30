import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { EnquiryForm } from '../components/EnquiryForm';

function cleanParam(value: string | null, maxLen: number): string {
  if (!value) return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

export const RequestQuotePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTemplate = cleanParam(searchParams.get('template'), 120);
  const initialService = cleanParam(searchParams.get('service'), 100);

  return (
    <>
      <PageSEO
        title="Request a Project Quote"
        description="Submit your project details, selected website template, and budget range to receive a clear proposal from NEXORA."
      />

      <section className="bg-[#0B0B0D] py-16 lg:py-24">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <Link
            to="/templates"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#B8B1A6] hover:text-[#C8A97E] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Browse Templates</span>
          </Link>

          <div className="mt-6 space-y-4">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C8A97E]">
              Project Brief
            </p>
            <h1
              className="font-editorial font-medium leading-[1.06] text-[#F5F0E8]"
              style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4rem)' }}
            >
              Request a Quote
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#B8B1A6]">
              Share what you are building, your preferred design direction, and an approximate
              budget range. We review every brief carefully and reply with practical next steps.
            </p>
            {initialTemplate && (
              <p className="text-sm text-[#C8A97E]">
                Selected starting design: <span className="font-medium text-[#F5F0E8]">{initialTemplate}</span>
              </p>
            )}
          </div>

          <div className="mt-10 rounded-xl border border-[#26262B] bg-[#111114] p-6 sm:p-10">
            <EnquiryForm
              initialService={initialService}
              initialTemplate={initialTemplate}
              submitLabel="Submit Quote Request"
            />
          </div>
        </div>
      </section>
    </>
  );
};
