"use client";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Star, X } from "lucide-react";
import { SavedFilter } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SortableSavedFilter({
  filter,
  active,
  onApply,
  onDelete,
}: {
  filter: SavedFilter;
  active: boolean;
  onApply: (f: SavedFilter) => void;
  onDelete: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: filter.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group flex items-center gap-2 rounded-md border border-transparent px-2 py-1.5 text-sm hover:border-border hover:bg-muted/40",
        isDragging && "opacity-50 bg-muted",
        active && "border-primary/40 bg-primary/10"
      )}
    >
      <button
        className="cursor-grab touch-none text-muted-foreground hover:text-foreground active:cursor-grabbing"
        {...attributes}
        {...listeners}
        aria-label="Drag to reorder"
      >
        <GripVertical className="h-4 w-4" />
      </button>
      <button className="flex flex-1 items-center gap-1.5 text-left truncate" onClick={() => onApply(filter)}>
        {active && <Star className="h-3 w-3 fill-primary text-primary shrink-0" />}
        <span className="truncate">{filter.name}</span>
      </button>
      <Button
        variant="ghost"
        size="icon"
        className="h-6 w-6 opacity-0 group-hover:opacity-100"
        onClick={() => onDelete(filter.id)}
      >
        <X className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}
