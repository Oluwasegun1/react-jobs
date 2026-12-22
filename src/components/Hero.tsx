import React from "react";
import { FaArrowRight, FaPlus, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";

interface HeroProps {
  title?: string;
  subtitle?: string;
}

const Hero: React.FC<HeroProps> = ({
  title = "Find Your Next React Role",
  subtitle = "Discover curated React, TypeScript, and front-end engineering roles at teams building modern products.",
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-700 py-20 sm:py-24">
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-white/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-violet-400/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-indigo-50 backdrop-blur-sm">
          React Developer Job Board
        </span>

        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-indigo-100 sm:text-lg">
          {subtitle}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Link
            to="/jobs"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-indigo-700 shadow-lg shadow-indigo-900/20 transition hover:bg-indigo-50 sm:w-auto"
          >
            <FaSearch className="h-3.5 w-3.5" />
            Browse Jobs
            <FaArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/add-job"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:w-auto"
          >
            <FaPlus className="h-3.5 w-3.5" />
            Post a Job
          </Link>
        </div>

        <dl className="mx-auto mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/15 pt-8">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-indigo-200">
              Roles
            </dt>
            <dd className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Curated
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-indigo-200">
              Access
            </dt>
            <dd className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Free
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-indigo-200">
              Stack
            </dt>
            <dd className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              React
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};

export default Hero;
