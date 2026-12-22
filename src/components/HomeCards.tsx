import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaBuilding, FaCode } from "react-icons/fa";
import Card from "./Card";

const HomeCards: React.FC = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2">
        <Card className="border-slate-200 bg-white">
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
            <FaCode className="h-5 w-5" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">For Developers</h2>
          <p className="mt-2 mb-6 text-slate-600 leading-relaxed">
            Explore full-time, remote, and contract React roles with transparent
            salary ranges and direct company contact details.
          </p>
          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Browse Jobs
            <FaArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Card>

        <Card className="border-indigo-200 bg-indigo-50/80">
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <FaBuilding className="h-5 w-5" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">For Employers</h2>
          <p className="mt-2 mb-6 text-slate-600 leading-relaxed">
            Reach focused React engineers by publishing your open position in
            minutes. Edit or manage your listings anytime.
          </p>
          <Link
            to="/add-job"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Post a Job
            <FaArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Card>
      </div>
    </section>
  );
};

export default HomeCards;
