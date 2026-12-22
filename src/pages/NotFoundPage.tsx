import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaExclamationTriangle } from "react-icons/fa";

const NotFoundPage: React.FC = () => {
  return (
    <section className="mx-auto flex max-w-lg flex-col items-center justify-center px-4 py-24 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-500">
        <FaExclamationTriangle className="h-8 w-8" />
      </div>
      <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
        Error 404
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
      >
        <FaArrowLeft className="h-3.5 w-3.5" />
        Back to Home
      </Link>
    </section>
  );
};

export default NotFoundPage;
