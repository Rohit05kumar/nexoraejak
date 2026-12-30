import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="mx-auto max-w-[1320px] px-5 sm:px-8 py-28 text-center">
      <PageSEO title="Page Not Found" description="The page you requested does not exist." />
      <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#C8A97E]">404</p>
      <h1 className="mt-3 font-editorial text-5xl sm:text-6xl font-medium text-[#F5F0E8]">
        Page Not Found
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm sm:text-base text-[#B8B1A6]">
        The page you are looking for may have moved or no longer exists.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C8A97E] px-6 text-sm font-medium text-[#0B0B0D] hover:bg-[#D9BE97] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
        <Link
          to="/templates"
          className="inline-flex min-h-[44px] items-center rounded-md border border-[#32323A] px-6 text-sm text-[#F5F0E8] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors"
        >
          Browse Templates
        </Link>
      </div>
    </section>
  );
};
