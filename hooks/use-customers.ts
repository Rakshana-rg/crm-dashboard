"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Customer, CustomerFilters, SortDirection, SortField } from "@/lib/types";
import { toast } from "sonner";

export interface CustomerQueryParams {
  search: string;
  filters: CustomerFilters;
  page: number;
  pageSize: number;
  sortField: SortField;
  sortDir: SortDirection;
}

interface CustomersResponse {
  data: Customer[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

function buildQueryString(params: CustomerQueryParams): string {
  const sp = new URLSearchParams();
  if (params.search) sp.set("search", params.search);
  params.filters.status.forEach((s) => sp.append("status", s));
  params.filters.companies.forEach((c) => sp.append("company", c));
  if (params.filters.dateFrom) sp.set("dateFrom", params.filters.dateFrom);
  if (params.filters.dateTo) sp.set("dateTo", params.filters.dateTo);
  if (params.filters.phone) sp.set("phone", params.filters.phone);
  if (params.filters.emailContains) sp.set("emailContains", params.filters.emailContains);
  sp.set("page", String(params.page));
  sp.set("pageSize", String(params.pageSize));
  sp.set("sortField", params.sortField);
  sp.set("sortDir", params.sortDir);
  return sp.toString();
}

export function useCustomers(params: CustomerQueryParams) {
  return useQuery<CustomersResponse>({
    queryKey: ["customers", params],
    queryFn: async () => {
      const res = await fetch(`/api/customers?${buildQueryString(params)}`);
      if (!res.ok) throw new Error("Failed to load customers");
      return res.json();
    },
    placeholderData: (prev) => prev,
  });
}

export function useCreateCustomer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<Customer>) => {
      const res = await fetch("/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to create customer");
      }
      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["customers"] });
      toast.success("Customer added successfully");
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

export function useUpdateCustomer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: Partial<Customer> }) => {
      const res = await fetch(`/api/customers/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to update customer");
      }
      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["customers"] });
      toast.success("Customer updated");
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

export function useDeleteCustomer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/customers/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete customer");
      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["customers"] });
      toast.success("Customer deleted");
    },
    onError: (e: Error) => toast.error(e.message),
  });
}
