import React, { useEffect, useState, useCallback } from "react";
import { FaFilter, FaSearch, FaTimes } from "react-icons/fa";
import { JOB_TYPES, SALARY_RANGES } from "../constants/jobs";
import { SearchFilters as SearchFiltersType } from "../types";

interface SearchFiltersProps {
  onFiltersChange: (filters: SearchFiltersType) => void;
  className?: string;
}

const EMPTY_FILTERS: SearchFiltersType = {
  search: "",
  type: "",
  location: "",
  salary: "",
};

const SearchFilters: React.FC<SearchFiltersProps> = ({
  onFiltersChange,
  className = "",
}) => {
  const [filters, setFilters] = useState<SearchFiltersType>(EMPTY_FILTERS);
  const [showFilters, setShowFilters] = useState(false);

  // Debounce filter updates so typing doesn't fire a query per keystroke
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onFiltersChange(filters);
    }, 300);

    return () => window.clearTimeout(timer);
  }, [filters, onFiltersChange]);

  const handleFilterChange = useCallback(
    (key: keyof SearchFiltersType, value: string) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const clearFilters = useCallback(() => {
    setFilters(EMPTY_FILTERS);
  }, []);

  const activeFilterCount = [
    filters.type,
    filters.location,
    filters.salary,
  ].filter(Boolean).length;

  const hasActiveFilters = Boolean(
    filters.search || filters.type || filters.location || filters.salary
  );

  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 ${className}`}
    >
      {/* Search row */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor="job-search" className="sr-only">
            Search jobs
          </label>
          <FaSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="job-search"
            type="text"
            placeholder="Search by title, company, or keywords..."
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <button
          type="button"
          onClick={() => setShowFilters((open) => !open)}
          aria-expanded={showFilters}
          className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
            showFilters || activeFilterCount > 0
              ? "border-indigo-200 bg-indigo-50 text-indigo-700"
              : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          <FaFilter className="h-3.5 w-3.5" />
          Filters
          {activeFilterCount > 0 && (
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-indigo-600 px-1.5 text-xs font-semibold text-white">
              {activeFilterCount}
            </span>
          )}
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <FaTimes className="h-3.5 w-3.5" />
            Clear
          </button>
        )}
      </div>

      {/* Expandable filters */}
      {showFilters && (
        <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 md:grid-cols-3">
          <div>
            <label
              htmlFor="filter-type"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Job Type
            </label>
            <select
              id="filter-type"
              value={filters.type}
              onChange={(e) => handleFilterChange("type", e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="">All Types</option>
              {JOB_TYPES.map((jobType) => (
                <option key={jobType} value={jobType}>
                  {jobType}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-location"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Location
            </label>
            <input
              id="filter-location"
              type="text"
              placeholder="e.g. Remote, Boston..."
              value={filters.location}
              onChange={(e) => handleFilterChange("location", e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="filter-salary"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Salary Range
            </label>
            <select
              id="filter-salary"
              value={filters.salary}
              onChange={(e) => handleFilterChange("salary", e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="">All Salaries</option>
              {SALARY_RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
          {filters.search && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
              Search: {filters.search}
              <button
                type="button"
                aria-label="Remove search filter"
                onClick={() => handleFilterChange("search", "")}
                className="text-indigo-500 hover:text-indigo-800"
              >
                <FaTimes size={10} />
              </button>
            </span>
          )}
          {filters.type && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              Type: {filters.type}
              <button
                type="button"
                aria-label="Remove job type filter"
                onClick={() => handleFilterChange("type", "")}
                className="text-emerald-500 hover:text-emerald-800"
              >
                <FaTimes size={10} />
              </button>
            </span>
          )}
          {filters.location && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
              Location: {filters.location}
              <button
                type="button"
                aria-label="Remove location filter"
                onClick={() => handleFilterChange("location", "")}
                className="text-sky-500 hover:text-sky-800"
              >
                <FaTimes size={10} />
              </button>
            </span>
          )}
          {filters.salary && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
              Salary: {filters.salary}
              <button
                type="button"
                aria-label="Remove salary filter"
                onClick={() => handleFilterChange("salary", "")}
                className="text-violet-500 hover:text-violet-800"
              >
                <FaTimes size={10} />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchFilters;
