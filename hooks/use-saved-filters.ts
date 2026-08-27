"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SavedFilter, CustomerFilters } from "@/lib/types";
import { toast } from "sonner";

export function useSavedFilters() {
  return useQuery<SavedFilter[]>({
    queryKey: ["saved-filters"],
    queryFn: async () => {
      const res = await fetch("/api/saved-filters");
      if (!res.ok) throw new Error("Failed to load saved filters");
      return res.json();
    },
  });
}

export function useCreateSavedFilter() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: { name: string; filters: CustomerFilters }) => {
      const res = await fetch("/api/saved-filters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to save filter");
      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["saved-filters"] });
      toast.success("Filter saved");
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

export function useReorderSavedFilters() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (orderedIds: string[]) => {
      const res = await fetch("/api/saved-filters", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderedIds }),
      });
      if (!res.ok) throw new Error("Failed to reorder filters");
      return res.json();
    },
    onMutate: async (orderedIds: string[]) => {
      await qc.cancelQueries({ queryKey: ["saved-filters"] });
      const previous = qc.getQueryData<SavedFilter[]>(["saved-filters"]);
      if (previous) {
        const map = new Map(previous.map((f) => [f.id, f]));
        const next = orderedIds
          .map((id, idx) => {
            const f = map.get(id);
            return f ? { ...f, order: idx } : null;
          })
          .filter((f): f is SavedFilter => f !== null);
        qc.setQueryData(["saved-filters"], next);
      }
      return { previous };
    },
    onError: (_e, _vars, context) => {
      if (context?.previous) qc.setQueryData(["saved-filters"], context.previous);
      toast.error("Failed to reorder filters");
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ["saved-filters"] }),
  });
}

export function useDeleteSavedFilter() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/saved-filters/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete filter");
      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["saved-filters"] });
      toast.success("Filter removed");
    },
  });
}
