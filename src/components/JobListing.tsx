import React, { useEffect, useRef, useState } from "react";
import { FaMapMarkerAlt, FaRegBuilding } from "react-icons/fa";
import { HiEllipsisVertical } from "react-icons/hi2";
import { Link } from "react-router-dom";
import { Job } from "../types";

interface JobListingProps {
  job: Job;
  onDelete?: (job: Job) => void;
}

const MAX_DESCRIPTION_LENGTH = 110;

const TYPE_BADGE_STYLES: Record<string, string> = {
  "Full-Time": "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  "Part-Time": "bg-amber-50 text-amber-700 ring-amber-600/20",
  Remote: "bg-sky-50 text-sky-700 ring-sky-600/20",
  Contract: "bg-violet-50 text-violet-700 ring-violet-600/20",
  Internship: "bg-rose-50 text-rose-700 ring-rose-600/20",
};

const JobListing: React.FC<JobListingProps> = ({ job, onDelete }) => {
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const rawDescription = job.description ?? "";
  const isTruncatable = rawDescription.length > MAX_DESCRIPTION_LENGTH;
  const displayedDescription =
    showFullDescription || !isTruncatable
      ? rawDescription
      : `${rawDescription.slice(0, MAX_DESCRIPTION_LENGTH).trimEnd()}...`;

  const badgeClass =
    TYPE_BADGE_STYLES[job.type] ??
    "bg-slate-100 text-slate-700 ring-slate-500/20";

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md">
      {/* Header row: badge & action menu */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${badgeClass}`}
        >
          {job.type || "Role"}
        </span>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            aria-label={`Actions for ${job.title}`}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <HiEllipsisVertical className="h-5 w-5" />
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 z-20 mt-1.5 w-36 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg"
            >
              <Link
                role="menuitem"
                to={`/edit-job/${job._id}`}
                className="block px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50"
                onClick={() => setMenuOpen(false)}
              >
                Edit Job
              </Link>
              {onDelete && (
                <button
                  role="menuitem"
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onDelete(job);
                  }}
                  className="block w-full px-4 py-2 text-left text-sm text-red-600 transition hover:bg-red-50"
                >
                  Delete Job
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Title & Company */}
      <div className="mb-3">
        <h3 className="text-lg font-bold leading-snug text-slate-900 group-hover:text-indigo-700 transition-colors">
          <Link to={`/jobs/${job._id}`} className="hover:underline">
            {job.title}
          </Link>
        </h3>
        {job.company?.name && (
          <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-slate-500">
            <FaRegBuilding className="h-3.5 w-3.5 text-slate-400" />
            {job.company.name}
          </p>
        )}
      </div>

      {/* Description */}
      <div className="mb-5 text-sm leading-relaxed text-slate-600">
        <p>{displayedDescription}</p>
        {isTruncatable && (
          <button
            type="button"
            onClick={() => setShowFullDescription((prev) => !prev)}
            className="mt-1.5 text-xs font-semibold text-indigo-600 transition hover:text-indigo-800"
          >
            {showFullDescription ? "Show less" : "Show more"}
          </button>
        )}
      </div>

      {/* Salary */}
      <div className="mt-auto">
        <p className="mb-4 text-sm font-semibold text-indigo-700">
          {job.salary}
          <span className="font-normal text-slate-500"> / year</span>
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <span className="flex min-w-0 items-center gap-1.5 text-sm text-slate-600">
            <FaMapMarkerAlt className="h-3.5 w-3.5 flex-shrink-0 text-orange-600" />
            <span className="truncate">{job.location}</span>
          </span>

          <Link
            to={`/jobs/${job._id}`}
            className="flex-shrink-0 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
};

export default JobListing;
