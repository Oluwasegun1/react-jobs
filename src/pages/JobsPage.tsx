import React, { useState, useCallback } from "react";
import JobsListing from "../components/JobsListing";
import SearchFilters from "../components/SearchFilters";
import { SearchFilters as SearchFiltersType } from "../types";

const JobsPage: React.FC = () => {
  const [filters, setFilters] = useState<SearchFiltersType>({
    search: "",
    type: "",
    location: "",
    salary: "",
  });

  const handleFiltersChange = useCallback((newFilters: SearchFiltersType) => {
    setFilters(newFilters);
  }, []);

  return (
    <section className="bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Browse React Jobs
          </h1>
          <p className="mt-2 text-base text-slate-600">
            Search and filter open React engineering roles across teams
            worldwide
          </p>
        </div>

        <SearchFilters onFiltersChange={handleFiltersChange} className="mb-10" />

        <JobsListing filters={filters} />
      </div>
    </section>
  );
};

export default JobsPage;
