import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/images/logo.png";

const Navbar: React.FC = () => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "bg-white/15 text-white"
        : "text-indigo-100 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-indigo-500/40 bg-indigo-700/95 backdrop-blur supports-[backdrop-filter]:bg-indigo-700/90">
      <nav
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="flex h-16 items-center justify-between gap-4">
          <NavLink
            className="flex flex-shrink-0 items-center gap-2.5 focus:outline-none focus:ring-2 focus:ring-white/50 rounded-lg"
            to="/"
          >
            <img className="h-9 w-auto" src={logo} alt="React Jobs logo" />
            <span className="text-lg font-bold tracking-tight text-white sm:text-xl">
              React Jobs
            </span>
          </NavLink>

          <div className="flex items-center gap-1 sm:gap-2">
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/jobs" className={linkClass}>
              Jobs
            </NavLink>
            <NavLink
              to="/add-job"
              className={({ isActive }) =>
                `ml-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-white text-indigo-700 shadow-sm"
                    : "bg-white text-indigo-700 hover:bg-indigo-50 shadow-sm"
                }`
              }
            >
              Post Job
            </NavLink>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
