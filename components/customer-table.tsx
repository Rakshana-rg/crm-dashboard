"use client";
import { ArrowDown, ArrowUp, ArrowUpDown, Pencil, Trash2, Mail, Phone, Building2 } from "lucide-react";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Customer, SortDirection, SortField } from "@/lib/types";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

function SortButton({
  field,
  label,
  sortField,
  sortDir,
  onSort,
}: {
  field: SortField;
  label: string;
  sortField: SortField;
  sortDir: SortDirection;
  onSort: (f: SortField) => void;
}) {
  const active = sortField === field;
  return (
    <button
      className={cn(
        "flex items-center gap-1 hover:text-foreground transition-colors",
        active && "text-foreground font-medium"
      )}
      onClick={() => onSort(field)}
    >
      {label}
      {active ? (
        sortDir === "asc" ? (
          <ArrowUp className="h-3.5 w-3.5" />
        ) : (
          <ArrowDown className="h-3.5 w-3.5" />
        )
      ) : (
        <ArrowUpDown className="h-3.5 w-3.5 opacity-40" />
      )}
    </button>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function CustomerTable({
  customers,
  isLoading,
  sortField,
  sortDir,
  onSort,
  onRowClick,
  onEdit,
  onDelete,
}: {
  customers: Customer[];
  isLoading: boolean;
  sortField: SortField;
  sortDir: SortDirection;
  onSort: (f: SortField) => void;
  onRowClick: (c: Customer) => void;
  onEdit: (c: Customer) => void;
  onDelete: (c: Customer) => void;
}) {
  return (
    <>
      {/* Desktop table */}
      <div className="hidden md:block rounded-lg border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <SortButton field="name" label="Name" sortField={sortField} sortDir={sortDir} onSort={onSort} />
              </TableHead>
              <TableHead>
                <SortButton field="email" label="Email" sortField={sortField} sortDir={sortDir} onSort={onSort} />
              </TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>
                <SortButton field="company" label="Company" sortField={sortField} sortDir={sortDir} onSort={onSort} />
              </TableHead>
              <TableHead>Status</TableHead>
              <TableHead>
                <SortButton
                  field="lastContact"
                  label="Last Contact"
                  sortField={sortField}
                  sortDir={sortDir}
                  onSort={onSort}
                />
              </TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading &&
              Array.from({ length: 6 }).map((_, i) => (
                <TableRow key={i}>
                  {Array.from({ length: 7 }).map((_, j) => (
                    <TableCell key={j}>
                      <div className="h-4 w-full max-w-[120px] animate-pulse rounded bg-muted" />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            {!isLoading && customers.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-10 text-muted-foreground">
                  No customers match your filters.
                </TableCell>
              </TableRow>
            )}
            {!isLoading &&
              customers.map((c) => (
                <TableRow key={c.id} className="cursor-pointer" onClick={() => onRowClick(c)}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary text-xs font-semibold">
                        {initials(c.name)}
                      </div>
                      <span className="font-medium">{c.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{c.email}</TableCell>
                  <TableCell className="text-muted-foreground">{c.phone}</TableCell>
                  <TableCell>{c.company}</TableCell>
                  <TableCell>
                    <Badge variant={c.status === "active" ? "success" : "outline"} className="capitalize">
                      {c.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {format(new Date(c.lastContact), "MMM d, yyyy")}
                  </TableCell>
                  <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex justify-end gap-1">
                      <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => onEdit(c)}>
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => onDelete(c)}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {isLoading &&
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 rounded-lg border border-border bg-card animate-pulse" />
          ))}
        {!isLoading && customers.length === 0 && (
          <p className="text-center py-10 text-muted-foreground text-sm">No customers match your filters.</p>
        )}
        {!isLoading &&
          customers.map((c) => (
            <div
              key={c.id}
              className="rounded-lg border border-border bg-card p-4 space-y-3"
              onClick={() => onRowClick(c)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary text-sm font-semibold">
                    {initials(c.name)}
                  </div>
                  <div>
                    <p className="font-medium">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.company}</p>
                  </div>
                </div>
                <Badge variant={c.status === "active" ? "success" : "outline"} className="capitalize">
                  {c.status}
                </Badge>
              </div>
              <div className="space-y-1.5 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{c.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  {c.phone}
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="h-3.5 w-3.5 shrink-0" />
                  Last contact {format(new Date(c.lastContact), "MMM d, yyyy")}
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-1" onClick={(e) => e.stopPropagation()}>
                <Button size="sm" variant="outline" onClick={() => onEdit(c)}>
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </Button>
                <Button size="sm" variant="outline" onClick={() => onDelete(c)}>
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </Button>
              </div>
            </div>
          ))}
      </div>
    </>
  );
}
