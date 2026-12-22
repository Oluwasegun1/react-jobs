import React, { useState } from "react";
import { FaExclamationTriangle, FaRedo, FaSearch } from "react-icons/fa";
import { toast } from "react-toastify";
import JobListing from "./JobListing";
import JobCardSkeleton from "./JobCardSkeleton";
import ConfirmModal from "./ConfirmModal";
import { useJobs } from "../hooks/useJobs";
import { Job, SearchFilters } from "../types";

interface JobsListingProps {
  isHome?: boolean;
  filters?: Partial<SearchFilters>;
}

const JobsListing: React.FC<JobsListingProps> = ({
  isHome = false,
  filters,
}) => {
  const { jobs, loading, error, refetch, deleteJob } = useJobs({
    filters,
    limit: isHome ? 3 : undefined,
  });

  const [jobToDelete, setJobToDelete] = useState<Job | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirmDelete = async () => {
    if (!jobToDelete) return;
    setIsDeleting(true);
    try {
      await deleteJob(jobToDelete._id);
      toast.success("Job deleted successfully");
      setJobToDelete(null);
    } catch {
      toast.error("Failed to delete job. Please check your permissions.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <section className={isHome ? "bg-slate-50 px-4 py-12 sm:px-6 lg:px-8" : ""}>
      <div className={isHome ? "mx-auto max-w-7xl" : ""}>
        <div className="mb-8 flex flex-col items-center justify-between gap-2 sm:flex-row">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {isHome ? "Recent Jobs" : "All Open Roles"}
          </h2>
          {!loading && !error && (
            <span className="text-sm font-medium text-slate-500">
              {jobs.length} {jobs.length === 1 ? "job" : "jobs"}
              {isHome ? " featured" : " found"}
            </span>
          )}
        </div>

        {loading ? (
          <JobCardSkeleton count={isHome ? 3 : 6} />
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-white px-6 py-12 text-center shadow-sm">
            <FaExclamationTriangle className="mx-auto mb-4 h-10 w-10 text-red-500" />
            <h3 className="text-lg font-semibold text-slate-900">
              Couldn't load job listings
            </h3>
            <p className="mt-1 text-sm text-slate-600">{error}</p>
            <button
              type="button"
              onClick={refetch}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              <FaRedo className="h-3.5 w-3.5" />
              Try Again
            </button>
          </div>
        ) : jobs.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
            <FaSearch className="mx-auto mb-4 h-9 w-9 text-slate-300" />
            <h3 className="text-lg font-semibold text-slate-900">
              No matching jobs found
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Try adjusting your search keywords or clearing your filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job) => (
              <JobListing
                key={job._id}
                job={job}
                onDelete={(selected) => setJobToDelete(selected)}
              />
            ))}
          </div>
        )}
      </div>

      <ConfirmModal
        open={Boolean(jobToDelete)}
        title="Delete job listing?"
        description={
          jobToDelete
            ? `This will permanently remove "${jobToDelete.title}" from the job board. This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Job"
        loading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => !isDeleting && setJobToDelete(null)}
      />
    </section>
  );
};

export default JobsListing;
