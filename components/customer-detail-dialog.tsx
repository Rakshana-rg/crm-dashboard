"use client";
import { Mail, Phone, Building2, Calendar, Pencil, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Customer } from "@/lib/types";
import { format } from "date-fns";

export function CustomerDetailDialog({
  open,
  onOpenChange,
  customer,
  onEdit,
  onDelete,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  customer: Customer | null;
  onEdit: () => void;
  onDelete: () => void;
}) {
  if (!customer) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4 pr-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary font-semibold">
                {customer.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <div>
                <DialogTitle>{customer.name}</DialogTitle>
                <p className="text-sm text-muted-foreground">{customer.company || "No company"}</p>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <Button size="sm" variant="outline" onClick={onEdit}>
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </Button>
              <Button size="sm" variant="destructive" onClick={onDelete}>
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="space-y-3">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Contact Information</p>
            <div className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className="truncate">{customer.email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
              <span>{customer.phone || "—"}</span>
            </div>
          </div>
          <div className="space-y-3">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Company & Status</p>
            <div className="flex items-center gap-2 text-sm">
              <Building2 className="h-4 w-4 text-muted-foreground shrink-0" />
              <span>{customer.company || "—"}</span>
            </div>
            <Badge variant={customer.status === "active" ? "success" : "outline"} className="capitalize">
              {customer.status}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border">
          <div className="pt-3 space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Last Contact</p>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
              {format(new Date(customer.lastContact), "MMM d, yyyy")}
            </div>
          </div>
          <div className="pt-3 space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Created</p>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
              {format(new Date(customer.createdAt), "MMM d, yyyy")}
            </div>
          </div>
        </div>

        {customer.notes && (
          <div className="pt-2 border-t border-border">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide pt-3 pb-1.5">
              Notes & Interactions
            </p>
            <p className="text-sm whitespace-pre-wrap rounded-md bg-muted/40 p-3">{customer.notes}</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
