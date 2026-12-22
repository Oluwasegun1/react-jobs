import React from "react";

interface JobCardSkeletonProps {
  count?: number;
}

const JobCardSkeleton: React.FC<JobCardSkeletonProps> = ({ count = 3 }) => {
  return (
    <div
      className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      aria-label="Loading jobs"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="h-6 w-20 rounded-full bg-slate-200" />
            <div className="h-6 w-6 rounded-full bg-slate-200" />
          </div>
          <div className="mb-2 h-6 w-3/4 rounded bg-slate-200" />
          <div className="mb-5 h-4 w-1/2 rounded bg-slate-100" />
          <div className="space-y-2 mb-6">
            <div className="h-3.5 w-full rounded bg-slate-100" />
            <div className="h-3.5 w-5/6 rounded bg-slate-100" />
            <div className="h-3.5 w-2/3 rounded bg-slate-100" />
          </div>
          <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
            <div className="h-4 w-28 rounded bg-slate-200" />
            <div className="h-9 w-24 rounded-lg bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default JobCardSkeleton;
