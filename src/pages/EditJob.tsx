import React from "react";
import { Link, useLoaderData, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { toast } from "react-toastify";
import JobForm from "../components/JobForm";
import { updateJob } from "../lib/queries";
import { Job, JobFormData } from "../types";

const EditJob: React.FC = () => {
  const job = useLoaderData() as Job | null;
  const navigate = useNavigate();

  if (!job) {
    return (
      <section className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Job not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          We couldn't find the listing you tried to edit.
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

  const initialValues: JobFormData = {
    title: job.title ?? "",
    type: job.type ?? "Full-Time",
    location: job.location ?? "",
    description: job.description ?? "",
    salary: job.salary ?? "$70K - $80K",
    company: {
      _id: job.company?._id,
      name: job.company?.name ?? "",
      description: job.company?.description ?? "",
      contactEmail: job.company?.contactEmail ?? "",
      contactPhone: job.company?.contactPhone ?? "",
    },
  };

  const handleUpdate = async (data: JobFormData) => {
    try {
      await updateJob(job._id, data);
      toast.success("Job updated successfully");
      navigate(`/jobs/${job._id}`);
    } catch (error) {
      toast.error("Failed to update job. Please check your permissions.");
      console.error("Error updating job:", error);
    }
  };

  return (
    <JobForm
      title="Edit Job Listing"
      subtitle="Update the role details or company contact information below."
      submitLabel="Save Changes"
      submittingLabel="Saving..."
      cancelTo={`/jobs/${job._id}`}
      initialValues={initialValues}
      onSubmit={handleUpdate}
    />
  );
};

export default EditJob;
