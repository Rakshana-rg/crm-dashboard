"use client";
import * as React from "react";
import {
  Search,
  SlidersHorizontal,
  Plus,
  Download,
  LayoutGrid,
  TableProperties,
  Users2,
  UserCheck,
  FileStack,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { TopNav } from "@/components/top-nav";
import { ClientCardGrid } from "@/components/client-card-grid";
import { CustomerTable } from "@/components/customer-table";
import { PaginationControls } from "@/components/pagination-controls";
import { FiltersPanel, countActiveFilters } from "@/components/filters-panel";
import { CustomerFormDialog } from "@/components/customer-form-dialog";
import { CustomerDetailDialog } from "@/components/customer-detail-dialog";
import { DeleteConfirmDialog } from "@/components/delete-confirm-dialog";
import { useCustomers, useDeleteCustomer } from "@/hooks/use-customers";
import { useDebounce } from "@/hooks/use-debounce";
import { Customer, CustomerFilters, SortDirection, SortField, emptyFilters } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const [search, setSearch] = React.useState("");
  const debouncedSearch = useDebounce(search, 300);
  const [filters, setFilters] = React.useState<CustomerFilters>(emptyFilters);
  const [filterDraft, setFilterDraft] = React.useState<CustomerFilters>(emptyFilters);
  const [activeFilterId, setActiveFilterId] = React.useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = React.useState(false);

  const [view, setView] = React.useState<"table" | "grid">("table");
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [sortField, setSortField] = React.useState<SortField>("name");
  const [sortDir, setSortDir] = React.useState<SortDirection>("asc");

  const [formOpen, setFormOpen] = React.useState(false);
  const [editingCustomer, setEditingCustomer] = React.useState<Customer | null>(null);
  const [detailCustomer, setDetailCustomer] = React.useState<Customer | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<Customer | null>(null);

  const deleteCustomer = useDeleteCustomer();

  React.useEffect(() => {
    setPage(1);
  }, [debouncedSearch, filters, pageSize]);

  const { data, isLoading, isFetching, isError, error, refetch } = useCustomers({
    search: debouncedSearch,
    filters,
    page,
    pageSize,
    sortField,
    sortDir,
  });

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  }

  function exportCsv() {
    const rows = data?.data || [];
    const header = ["Name", "Email", "Phone", "Company", "Status", "Last Contact"];
    const csv = [
      header.join(","),
      ...rows.map((c) =>
        [c.name, c.email, c.phone, c.company, c.status, c.lastContact.slice(0, 10)]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(",")
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "customers.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const activeCount = countActiveFilters(filters);
  const activeOnPage = data?.data.filter((c) => c.status === "active").length ?? 0;

  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Customers</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Manage customer records, search, and filter your database
            </p>
          </div>
          <div className="flex-1 max-w-sm relative sm:ml-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, or company..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-border bg-card p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Users2 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <div className="text-xl font-semibold leading-none">{data?.total ?? "—"}</div>
              <p className="text-xs text-muted-foreground mt-1">Total matching filters</p>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-[var(--success-bg)] flex items-center justify-center">
              <UserCheck className="h-5 w-5 text-success" />
            </div>
            <div>
              <div className="text-xl font-semibold leading-none">{activeOnPage}</div>
              <p className="text-xs text-muted-foreground mt-1">Active on this page</p>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-accent flex items-center justify-center">
              <FileStack className="h-5 w-5 text-accent-foreground" />
            </div>
            <div>
              <div className="text-xl font-semibold leading-none">{data?.totalPages ?? "—"}</div>
              <p className="text-xs text-muted-foreground mt-1">Pages of results</p>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center rounded-lg border border-border p-0.5 bg-muted/40">
            <button
              className={cn(
                "h-8 px-2.5 rounded-md flex items-center gap-1.5 text-sm transition-colors",
                view === "table" ? "bg-card shadow-sm font-medium" : "text-muted-foreground"
              )}
              onClick={() => setView("table")}
            >
              <TableProperties className="h-3.5 w-3.5" />
              Table
            </button>
            <button
              className={cn(
                "h-8 px-2.5 rounded-md flex items-center gap-1.5 text-sm transition-colors",
                view === "grid" ? "bg-card shadow-sm font-medium" : "text-muted-foreground"
              )}
              onClick={() => setView("grid")}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Cards
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 ml-auto">
            {view === "grid" && (
              <Select value={sortField} onValueChange={(v) => setSortField(v as SortField)}>
                <SelectTrigger className="h-9 w-[150px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Sort: Name</SelectItem>
                  <SelectItem value="email">Sort: Email</SelectItem>
                  <SelectItem value="company">Sort: Company</SelectItem>
                  <SelectItem value="lastContact">Sort: Last contact</SelectItem>
                </SelectContent>
              </Select>
            )}
            <Button variant="outline" onClick={exportCsv}>
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setFilterDraft(filters);
                setFiltersOpen(true);
              }}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeCount > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 min-w-5 px-1.5">
                  {activeCount}
                </Badge>
              )}
            </Button>
            <Button
              onClick={() => {
                setEditingCustomer(null);
                setFormOpen(true);
              }}
            >
              <Plus className="h-4 w-4" />
              Add Customer
            </Button>
          </div>
        </div>

        {/* Error state */}
        {isError && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 flex flex-col items-center text-center gap-3">
            <AlertTriangle className="h-6 w-6 text-destructive" />
            <div>
              <p className="font-medium text-destructive">Couldn&apos;t load customers</p>
              <p className="text-sm text-muted-foreground mt-1">
                {error instanceof Error ? error.message : "Something went wrong while fetching data."}
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              <RefreshCw className="h-3.5 w-3.5" />
              Try again
            </Button>
          </div>
        )}

        {/* View */}
        {!isError && (
          <div className={isFetching ? "opacity-70 transition-opacity" : "transition-opacity"}>
            {view === "table" ? (
              <CustomerTable
                customers={data?.data || []}
                isLoading={isLoading}
                sortField={sortField}
                sortDir={sortDir}
                onSort={handleSort}
                onRowClick={setDetailCustomer}
                onEdit={(c) => {
                  setEditingCustomer(c);
                  setFormOpen(true);
                }}
                onDelete={setDeleteTarget}
              />
            ) : (
              <ClientCardGrid
                customers={data?.data || []}
                isLoading={isLoading}
                onCardClick={setDetailCustomer}
                onEdit={(c) => {
                  setEditingCustomer(c);
                  setFormOpen(true);
                }}
                onDelete={setDeleteTarget}
              />
            )}
          </div>
        )}

        {!isError && data && data.total > 0 && (
          <PaginationControls
            page={page}
            totalPages={data.totalPages}
            pageSize={pageSize}
            total={data.total}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
          />
        )}
      </main>

      {/* Filters drawer */}
      <FiltersPanel
        open={filtersOpen}
        onOpenChange={setFiltersOpen}
        draft={filterDraft}
        onDraftChange={setFilterDraft}
        onApply={(f) => setFilters(f)}
        onClearAll={() => setFilters(emptyFilters)}
        activeFilterId={activeFilterId}
        onActiveFilterIdChange={setActiveFilterId}
      />

      {/* Add / edit customer */}
      <CustomerFormDialog open={formOpen} onOpenChange={setFormOpen} customer={editingCustomer} />

      {/* Detail view */}
      <CustomerDetailDialog
        open={!!detailCustomer}
        onOpenChange={(v) => !v && setDetailCustomer(null)}
        customer={detailCustomer}
        onEdit={() => {
          if (detailCustomer) {
            setEditingCustomer(detailCustomer);
            setFormOpen(true);
            setDetailCustomer(null);
          }
        }}
        onDelete={() => {
          if (detailCustomer) {
            setDeleteTarget(detailCustomer);
            setDetailCustomer(null);
          }
        }}
      />

      {/* Delete confirmation */}
      <DeleteConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(v) => !v && setDeleteTarget(null)}
        name={deleteTarget?.name || ""}
        isPending={deleteCustomer.isPending}
        onConfirm={() => {
          if (deleteTarget) {
            deleteCustomer.mutate(deleteTarget.id, {
              onSuccess: () => setDeleteTarget(null),
            });
          }
        }}
      />
    </div>
  );
}
