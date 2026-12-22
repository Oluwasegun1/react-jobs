import { useState, useEffect, useCallback } from "react";
import { Job, JobFormData, SearchFilters } from "../types";
import {
  getJobs,
  createJob,
  updateJob as updateJobQuery,
  deleteJob as deleteJobQuery,
} from "../lib/queries";

interface UseJobsOptions {
  filters?: Partial<SearchFilters>;
  limit?: number;
}

interface UseJobsReturn {
  jobs: Job[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  addJob: (job: JobFormData) => Promise<Job>;
  updateJob: (id: string, job: JobFormData) => Promise<Job>;
  deleteJob: (id: string) => Promise<void>;
}

export const useJobs = (options: UseJobsOptions = {}): UseJobsReturn => {
  const { filters, limit } = options;
  const search = filters?.search ?? "";
  const type = filters?.type ?? "";
  const location = filters?.location ?? "";
  const salary = filters?.salary ?? "";

  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getJobs({
        filters: { search, type, location, salary },
        limit,
      });
      setJobs(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load job listings"
      );
    } finally {
      setLoading(false);
    }
  }, [search, type, location, salary, limit]);

  useEffect(() => {
    let active = true;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getJobs({
          filters: { search, type, location, salary },
          limit,
        });
        if (active) {
          setJobs(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load job listings"
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    load();
    return () => {
      active = false;
    };
  }, [search, type, location, salary, limit]);

  const addJob = useCallback(async (job: JobFormData) => {
    const created = await createJob(job);
    setJobs((prev) => [created, ...prev]);
    return created;
  }, []);

  const updateJob = useCallback(async (id: string, job: JobFormData) => {
    const updated = await updateJobQuery(id, job);
    setJobs((prev) => prev.map((item) => (item._id === id ? updated : item)));
    return updated;
  }, []);

  const deleteJob = useCallback(async (id: string) => {
    await deleteJobQuery(id);
    setJobs((prev) => prev.filter((item) => item._id !== id));
  }, []);

  return {
    jobs,
    loading,
    error,
    refetch: fetchJobs,
    addJob,
    updateJob,
    deleteJob,
  };
};
