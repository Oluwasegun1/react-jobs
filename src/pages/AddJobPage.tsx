import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import JobForm from "../components/JobForm";
import { createJob } from "../lib/queries";
import { JobFormData } from "../types";

const AddJobPage: React.FC = () => {
  const navigate = useNavigate();

  const handleCreate = async (data: JobFormData) => {
    try {
      const created = await createJob(data);
      toast.success("Job added successfully");
      navigate(`/jobs/${created._id}`);
    } catch (error) {
      toast.error("Failed to add job. Please check your permissions.");
      console.error("Error adding job:", error);
    }
  };

  return (
    <JobForm
      title="Post a New Job"
      subtitle="Share your open React role with developers actively looking for their next opportunity."
      submitLabel="Publish Job"
      submittingLabel="Publishing..."
      cancelTo="/jobs"
      onSubmit={handleCreate}
    />
  );
};

export default AddJobPage;
