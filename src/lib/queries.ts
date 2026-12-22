import { client } from "./sanityClient";
import { Job, JobFormData, SearchFilters } from "../types";

const JOB_PROJECTION = `{
  _id,
  title,
  type,
  location,
  description,
  salary,
  company->{
    _id,
    name,
    description,
    contactEmail,
    contactPhone
  }
}`;

export interface GetJobsOptions {
  filters?: Partial<SearchFilters>;
  limit?: number;
}

export async function getJobs(options: GetJobsOptions = {}): Promise<Job[]> {
  const { filters, limit } = options;
  const conditions: string[] = ['_type == "job"'];
  const params: Record<string, string> = {};

  if (filters?.search?.trim()) {
    conditions.push(
      "(title match $search || description match $search || company->name match $search)"
    );
    params.search = `${filters.search.trim()}*`;
  }

  if (filters?.type?.trim()) {
    conditions.push("type == $type");
    params.type = filters.type.trim();
  }

  if (filters?.location?.trim()) {
    conditions.push("location match $location");
    params.location = `${filters.location.trim()}*`;
  }

  if (filters?.salary?.trim()) {
    conditions.push("salary == $salary");
    params.salary = filters.salary.trim();
  }

  const slice = typeof limit === "number" ? `[0...${Math.max(0, limit)}]` : "";
  const query = `*[${conditions.join(" && ")}] | order(_createdAt desc) ${JOB_PROJECTION}${slice}`;

  return client.fetch<Job[]>(query, params);
}

export async function getJobById(id: string): Promise<Job | null> {
  if (!id) return null;
  const query = `*[_type == "job" && _id == $id][0] ${JOB_PROJECTION}`;
  return client.fetch<Job | null>(query, { id });
}

export async function createJob(data: JobFormData): Promise<Job> {
  const createdCompany = await client.create({
    _type: "company",
    name: data.company.name.trim(),
    description: data.company.description.trim(),
    contactEmail: data.company.contactEmail.trim(),
    contactPhone: data.company.contactPhone.trim(),
  });

  const createdJob = await client.create({
    _type: "job",
    title: data.title.trim(),
    type: data.type,
    location: data.location.trim(),
    description: data.description.trim(),
    salary: data.salary,
    company: {
      _type: "reference",
      _ref: createdCompany._id,
    },
  });

  return {
    _id: createdJob._id,
    title: data.title.trim(),
    type: data.type,
    location: data.location.trim(),
    description: data.description.trim(),
    salary: data.salary,
    company: {
      _id: createdCompany._id,
      name: data.company.name.trim(),
      description: data.company.description.trim(),
      contactEmail: data.company.contactEmail.trim(),
      contactPhone: data.company.contactPhone.trim(),
    },
  };
}

export async function updateJob(id: string, data: JobFormData): Promise<Job> {
  let companyId = data.company._id;

  if (companyId) {
    await client
      .patch(companyId)
      .set({
        name: data.company.name.trim(),
        description: data.company.description.trim(),
        contactEmail: data.company.contactEmail.trim(),
        contactPhone: data.company.contactPhone.trim(),
      })
      .commit();
  } else {
    const createdCompany = await client.create({
      _type: "company",
      name: data.company.name.trim(),
      description: data.company.description.trim(),
      contactEmail: data.company.contactEmail.trim(),
      contactPhone: data.company.contactPhone.trim(),
    });
    companyId = createdCompany._id;
  }

  await client
    .patch(id)
    .set({
      title: data.title.trim(),
      type: data.type,
      location: data.location.trim(),
      description: data.description.trim(),
      salary: data.salary,
      company: {
        _type: "reference",
        _ref: companyId,
      },
    })
    .commit();

  return {
    _id: id,
    title: data.title.trim(),
    type: data.type,
    location: data.location.trim(),
    description: data.description.trim(),
    salary: data.salary,
    company: {
      _id: companyId,
      name: data.company.name.trim(),
      description: data.company.description.trim(),
      contactEmail: data.company.contactEmail.trim(),
      contactPhone: data.company.contactPhone.trim(),
    },
  };
}

export async function deleteJob(jobId: string): Promise<void> {
  await client.delete(jobId);
}
