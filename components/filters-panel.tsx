"use client";
import * as React from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import { Filter as FilterIcon, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { CustomerFilters, CustomerStatus, SavedFilter, emptyFilters } from "@/lib/types";
import { ALL_COMPANIES } from "@/lib/seed-data";
import {
  useSavedFilters,
  useCreateSavedFilter,
  useReorderSavedFilters,
  useDeleteSavedFilter,
} from "@/hooks/use-saved-filters";
import { SortableSavedFilter } from "@/components/sortable-saved-filter";
import { MultiSelectDropdown } from "@/components/multi-select-dropdown";
import { toast } from "sonner";

export function countActiveFilters(f: CustomerFilters): number {
  let n = 0;
  if (f.status.length) n += 1;
  if (f.companies.length) n += 1;
  if (f.dateFrom || f.dateTo) n += 1;
  if (f.phone) n += 1;
  if (f.emailContains) n += 1;
  return n;
}

export function FiltersPanel({
  open,
  onOpenChange,
  draft,
  onDraftChange,
  onApply,
  onClearAll,
  activeFilterId,
  onActiveFilterIdChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  draft: CustomerFilters;
  onDraftChange: (f: CustomerFilters) => void;
  onApply: (f: CustomerFilters) => void;
  onClearAll: () => void;
  activeFilterId: string | null;
  onActiveFilterIdChange: (id: string | null) => void;
}) {
  const { data: savedFilters = [] } = useSavedFilters();
  const createFilter = useCreateSavedFilter();
  const reorderFilters = useReorderSavedFilters();
  const deleteFilter = useDeleteSavedFilter();
  const [filterName, setFilterName] = React.useState("");

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = savedFilters.findIndex((f) => f.id === active.id);
    const newIndex = savedFilters.findIndex((f) => f.id === over.id);
    const reordered = arrayMove(savedFilters, oldIndex, newIndex);
    reorderFilters.mutate(reordered.map((f) => f.id));
  }

  function toggleStatus(status: CustomerStatus) {
    const next = draft.status.includes(status)
      ? draft.status.filter((s) => s !== status)
      : [...draft.status, status];
    onDraftChange({ ...draft, status: next });
  }

  function handleSaveFilter() {
    if (!filterName.trim()) {
      toast.error("Give your filter a name first");
      return;
    }
    createFilter.mutate({ name: filterName.trim(), filters: draft });
    setFilterName("");
  }

  function applySavedFilter(f: SavedFilter) {
    onDraftChange(f.filters);
    onApply(f.filters);
    onActiveFilterIdChange(f.id);
  }

  const activeCount = countActiveFilters(draft);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col p-0">
        <div className="p-6 pb-2">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <FilterIcon className="h-4 w-4" />
              Filters
              {activeCount > 0 && <Badge variant="secondary">{activeCount} active</Badge>}
            </SheetTitle>
          </SheetHeader>
        </div>

        <div className="flex-1 overflow-y-auto px-6 space-y-6">
          {/* Status */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Status</Label>
              {draft.status.length > 0 && (
                <button
                  className="text-xs text-muted-foreground hover:text-foreground"
                  onClick={() => onDraftChange({ ...draft, status: [] })}
                >
                  Clear
                </button>
              )}
            </div>
            <div className="space-y-2">
              {(["active", "inactive"] as CustomerStatus[]).map((s) => (
                <label key={s} className="flex items-center gap-2 text-sm cursor-pointer">
                  <Checkbox checked={draft.status.includes(s)} onCheckedChange={() => toggleStatus(s)} />
                  <span className="capitalize">{s}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Company */}
          <div className="space-y-2">
            <Label>Company</Label>
            <MultiSelectDropdown
              label="Companies"
              options={ALL_COMPANIES}
              selected={draft.companies}
              onChange={(companies) => onDraftChange({ ...draft, companies })}
            />
          </div>

          {/* Date range */}
          <div className="space-y-2">
            <Label>Date Range (Last Contact)</Label>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <span className="text-xs text-muted-foreground">From</span>
                <Input
                  type="date"
                  value={draft.dateFrom || ""}
                  onChange={(e) => onDraftChange({ ...draft, dateFrom: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <span className="text-xs text-muted-foreground">To</span>
                <Input
                  type="date"
                  value={draft.dateTo || ""}
                  onChange={(e) => onDraftChange({ ...draft, dateTo: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label>Phone Number</Label>
            <Input
              placeholder="(555) 123-4567"
              value={draft.phone || ""}
              onChange={(e) => onDraftChange({ ...draft, phone: e.target.value })}
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label>Email Contains</Label>
            <Input
              placeholder="e.g. @gmail.com"
              value={draft.emailContains || ""}
              onChange={(e) => onDraftChange({ ...draft, emailContains: e.target.value })}
            />
          </div>

          {/* Save filter */}
          <div className="space-y-2 border-t border-border pt-4">
            <Label>Save Current Filters</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Filter name..."
                value={filterName}
                onChange={(e) => setFilterName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSaveFilter()}
              />
              <Button variant="secondary" onClick={handleSaveFilter} disabled={createFilter.isPending}>
                Save
              </Button>
            </div>
          </div>

          {/* Saved filters - drag & drop reorderable */}
          <div className="space-y-2 pb-4">
            <Label>Saved Filters</Label>
            <p className="text-xs text-muted-foreground -mt-1">Drag to reorder</p>
            {savedFilters.length === 0 ? (
              <p className="text-xs text-muted-foreground">No saved filters yet.</p>
            ) : (
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={savedFilters.map((f) => f.id)} strategy={verticalListSortingStrategy}>
                  <div className="space-y-1">
                    {savedFilters.map((f) => (
                      <SortableSavedFilter
                        key={f.id}
                        filter={f}
                        active={activeFilterId === f.id}
                        onApply={applySavedFilter}
                        onDelete={(id) => deleteFilter.mutate(id)}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            )}
          </div>
        </div>

        <div className="border-t border-border p-4 flex gap-2 bg-card">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => {
              onDraftChange(emptyFilters);
              onClearAll();
              onActiveFilterIdChange(null);
            }}
          >
            <X className="h-4 w-4" />
            Clear All
          </Button>
          <Button
            className="flex-1"
            onClick={() => {
              onApply(draft);
              onOpenChange(false);
            }}
          >
            Apply Filters
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
