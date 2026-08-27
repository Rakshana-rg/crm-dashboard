export type CustomerStatus = "active" | "inactive";

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: CustomerStatus;
  lastContact: string; // ISO date
  notes: string;
  createdAt: string;
  order: number;
}

export interface SavedFilter {
  id: string;
  name: string;
  order: number;
  filters: CustomerFilters;
}

export interface CustomerFilters {
  status: CustomerStatus[];
  companies: string[];
  dateFrom?: string;
  dateTo?: string;
  phone?: string;
  emailContains?: string;
}

export const emptyFilters: CustomerFilters = {
  status: [],
  companies: [],
  dateFrom: undefined,
  dateTo: undefined,
  phone: "",
  emailContains: "",
};

export type SortField = "name" | "email" | "lastContact" | "company";
export type SortDirection = "asc" | "desc";
