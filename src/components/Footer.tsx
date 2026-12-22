import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <img className="h-7 w-auto rounded bg-indigo-600 p-1" src={logo} alt="React Jobs" />
          <span className="text-sm font-semibold text-slate-900">
            React Jobs
          </span>
        </Link>

        <nav className="flex items-center gap-6 text-sm text-slate-600">
          <Link to="/" className="transition hover:text-indigo-600">
            Home
          </Link>
          <Link to="/jobs" className="transition hover:text-indigo-600">
            Browse Jobs
          </Link>
          <Link to="/add-job" className="transition hover:text-indigo-600">
            Post a Job
          </Link>
        </nav>

        <p className="text-xs text-slate-500">
          © {year} React Jobs. Built with React, Vite & Sanity.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
