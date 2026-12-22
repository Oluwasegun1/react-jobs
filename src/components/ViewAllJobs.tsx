import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const ViewAllJobs: React.FC = () => {
  return (
    <section className="mx-auto max-w-lg px-4 pb-16 pt-4 text-center">
      <Link
        to="/jobs"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-4 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
      >
        View All Jobs
        <FaArrowRight className="h-3.5 w-3.5" />
      </Link>
    </section>
  );
};

export default ViewAllJobs;
