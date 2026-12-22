import React, { useState } from "react";
import {
  FaArrowLeft,
  FaEnvelope,
  FaEdit,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaPhone,
  FaTrash,
} from "react-icons/fa";
import { Link, useLoaderData, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ConfirmModal from "../components/ConfirmModal";
import { deleteJob } from "../lib/queries";
import { Job } from "../types";

const TYPE_BADGE_STYLES: Record<string, string> = {
  "Full-Time": "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  "Part-Time": "bg-amber-50 text-amber-700 ring-amber-600/20",
  Remote: "bg-sky-50 text-sky-700 ring-sky-600/20",
  Contract: "bg-violet-50 text-violet-700 ring-violet-600/20",
  Internship: "bg-rose-50 text-rose-700 ring-rose-600/20",
};

const JobPage: React.FC = () => {
  const navigate = useNavigate();
  const job = useLoaderData() as Job | null;
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!job) return;
    setIsDeleting(true);
    try {
      await deleteJob(job._id);
      toast.success("Job deleted successfully");
      navigate("/jobs");
    } catch {
      toast.error("Failed to delete job. Please check your permissions.");
    } finally {
      setIsDeleting(false);
    }
  };

  if (!job) {
    return (
      <section className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Job not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          This listing may have been removed or the link may be invalid.
        </p>
        <Link
          to="/jobs"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <FaArrowLeft className="h-3.5 w-3.5" />
          Back to Job Listings
        </Link>
      </section>
    );
  }

  const badgeClass =
    TYPE_BADGE_STYLES[job.type] ??
    "bg-slate-100 text-slate-700 ring-slate-500/20";

  return (
    <section className="bg-slate-50 pb-16">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 transition hover:text-indigo-800"
          >
            <FaArrowLeft className="h-3.5 w-3.5" />
            Back to Job Listings
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-70/30">
          {/* Main column */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${badgeClass}`}
                >
                  {job.type}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-orange-700">
                  <FaMapMarkerAlt className="h-3.5 w-3.5" />
                  {job.location}
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {job.title}
              </h1>

              {job.company?.name && (
                <p className="mt-2 text-base font-medium text-slate-600">
                  {job.company.name}
                </p>
              )}

              <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
                <FaMoneyBillWave className="h-4 w-4" />
                {job.salary} / year
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="mb-4 text-lg font-bold text-slate-900">
                Job Description
              </h2>
              <p className="whitespace-pre-line text-sm leading-7 text-slate-700 sm:text-base">
                {job.description}
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Company Info
              </h2>
              <h3 className="mt-3 text-xl font-bold text-slate-900">
                {job.company?.name || "Confidential Company"}
              </h3>
              {job.company?.description && (
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {job.company.description}
                </p>
              )}

              <hr className="my-5 border-slate-100" />

              <div className="space-y-4">
                {job.company?.contactEmail && (
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Contact Email
                    </p>
                    <a
                      href={`mailto:${job.company.contactEmail}`}
                      className="flex items-center gap-2 break-all rounded-lg bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700 transition hover:bg-indigo-100"
                    >
                      <FaEnvelope className="h-3.5 w-3.5 flex-shrink-0" />
                      {job.company.contactEmail}
                    </a>
                  </div>
                )}

                {job.company?.contactPhone && (
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Contact Phone
                    </p>
                    <a
                      href={`tel:${job.company.contactPhone}`}
                      className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-200"
                    >
                      <FaPhone className="h-3.5 w-3.5 flex-shrink-0" />
                      {job.company.contactPhone}
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
                Manage Listing
              </h2>
              <div className="space-y-2.5">
                <Link
                  to={`/edit-job/${job._id}`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  <FaEdit className="h-3.5 w-3.5" />
                  Edit Job
                </Link>
                <button
                  type="button"
                  onClick={() => setConfirmOpen(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <FaTrash className="h-3.5 w-3.5" />
                  Delete Job
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Delete job listing?"
        description={`This will permanently remove "${job.title}" from the job board. This action cannot be undone.`}
        confirmLabel="Delete Job"
        loading={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => !isDeleting && setConfirmOpen(false)}
      />
    </section>
  );
};

export default JobPage;
