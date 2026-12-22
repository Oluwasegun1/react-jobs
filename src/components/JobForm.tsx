import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBriefcase, FaBuilding, FaSpinner } from "react-icons/fa";
import { JOB_TYPES, SALARY_RANGES } from "../constants/jobs";
import { JobFormData } from "../types";

interface JobFormProps {
  title: string;
  subtitle: string;
  submitLabel: string;
  submittingLabel: string;
  cancelTo: string;
  initialValues?: JobFormData;
  onSubmit: (data: JobFormData) => Promise<void>;
}

const DEFAULT_VALUES: JobFormData = {
  title: "",
  type: "Full-Time",
  location: "",
  description: "",
  salary: "$70K - $80K",
  company: {
    name: "",
    description: "",
    contactEmail: "",
    contactPhone: "",
  },
};

const inputClasses =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20";

const labelClasses = "mb-1.5 block text-sm font-medium text-slate-700";

const JobForm: React.FC<JobFormProps> = ({
  title,
  subtitle,
  submitLabel,
  submittingLabel,
  cancelTo,
  initialValues,
  onSubmit,
}) => {
  const [formData, setFormData] = useState<JobFormData>(
    initialValues ?? DEFAULT_VALUES
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = <K extends keyof Omit<JobFormData, "company">>(
    field: K,
    value: JobFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updateCompanyField = <K extends keyof JobFormData["company"]>(
    field: K,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      company: { ...prev.company, [field]: value },
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      await onSubmit(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 space-y-8"
        >
          {/* Job Details */}
          <div>
            <div className="mb-5 flex items-center gap-2 border-b border-slate-100 pb-3">
              <FaBriefcase className="text-indigo-600" />
              <h2 className="text-lg font-semibold text-slate-900">
                Job Details
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="title" className={labelClasses}>
                  Job Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  className={inputClasses}
                  placeholder="e.g. Senior React Developer"
                  required
                  value={formData.title}
                  onChange={(e) => updateField("title", e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="type" className={labelClasses}>
                  Job Type <span className="text-red-500">*</span>
                </label>
                <select
                  id="type"
                  name="type"
                  className={inputClasses}
                  required
                  value={formData.type}
                  onChange={(e) => updateField("type", e.target.value)}
                >
                  {JOB_TYPES.map((jobType) => (
                    <option key={jobType} value={jobType}>
                      {jobType}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="salary" className={labelClasses}>
                  Salary Range <span className="text-red-500">*</span>
                </label>
                <select
                  id="salary"
                  name="salary"
                  className={inputClasses}
                  required
                  value={formData.salary}
                  onChange={(e) => updateField("salary", e.target.value)}
                >
                  {SALARY_RANGES.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="location" className={labelClasses}>
                  Location <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  className={inputClasses}
                  placeholder="e.g. Remote, or San Francisco, CA"
                  required
                  value={formData.location}
                  onChange={(e) => updateField("location", e.target.value)}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="description" className={labelClasses}>
                  Job Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  className={inputClasses}
                  rows={5}
                  placeholder="Describe the role, responsibilities, tech stack, and qualifications..."
                  required
                  value={formData.description}
                  onChange={(e) => updateField("description", e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Company Information */}
          <div>
            <div className="mb-5 flex items-center gap-2 border-b border-slate-100 pb-3">
              <FaBuilding className="text-indigo-600" />
              <h2 className="text-lg font-semibold text-slate-900">
                Company Information
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="company" className={labelClasses}>
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  className={inputClasses}
                  placeholder="e.g. Acme Labs"
                  required
                  value={formData.company.name}
                  onChange={(e) => updateCompanyField("name", e.target.value)}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="company_description" className={labelClasses}>
                  Company Description
                </label>
                <textarea
                  id="company_description"
                  name="company_description"
                  className={inputClasses}
                  rows={3}
                  placeholder="Tell developers what your company builds and its culture..."
                  value={formData.company.description}
                  onChange={(e) =>
                    updateCompanyField("description", e.target.value)
                  }
                />
              </div>

              <div>
                <label htmlFor="contact_email" className={labelClasses}>
                  Contact Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="contact_email"
                  name="contact_email"
                  className={inputClasses}
                  placeholder="hiring@company.com"
                  required
                  value={formData.company.contactEmail}
                  onChange={(e) =>
                    updateCompanyField("contactEmail", e.target.value)
                  }
                />
              </div>

              <div>
                <label htmlFor="contact_phone" className={labelClasses}>
                  Contact Phone
                </label>
                <input
                  type="tel"
                  id="contact_phone"
                  name="contact_phone"
                  className={inputClasses}
                  placeholder="Optional phone number"
                  value={formData.company.contactPhone}
                  onChange={(e) =>
                    updateCompanyField("contactPhone", e.target.value)
                  }
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
            <Link
              to={cancelTo}
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting && <FaSpinner className="animate-spin" />}
              {isSubmitting ? submittingLabel : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default JobForm;
