export interface Company {
  _id?: string;
  name: string;
  description: string;
  contactEmail: string;
  contactPhone: string;
}

export interface Job {
  _id: string;
  title: string;
  type: string;
  location: string;
  description: string;
  salary: string;
  company?: Company | null;
}

export interface JobFormData {
  title: string;
  type: string;
  location: string;
  description: string;
  salary: string;
  company: {
    _id?: string;
    name: string;
    description: string;
    contactEmail: string;
    contactPhone: string;
  };
}

export interface SearchFilters {
  search: string;
  type: string;
  location: string;
  salary: string;
}
