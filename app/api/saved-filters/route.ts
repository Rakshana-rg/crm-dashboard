import { NextRequest, NextResponse } from "next/server";
import { getSavedFiltersDb, setSavedFiltersDb } from "@/lib/db";
import { SavedFilter } from "@/lib/types";

export async function GET() {
  const filters = [...getSavedFiltersDb()].sort((a, b) => a.order - b.order);
  return NextResponse.json(filters);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body.name) {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }
  const filters = getSavedFiltersDb();
  const newFilter: SavedFilter = {
    id: `sf_${Date.now()}`,
    name: body.name,
    order: filters.length,
    filters: body.filters,
  };
  setSavedFiltersDb([...filters, newFilter]);
  return NextResponse.json(newFilter, { status: 201 });
}

// Bulk reorder (used by drag-and-drop)
export async function PUT(req: NextRequest) {
  const body = (await req.json()) as { orderedIds: string[] };
  const filters = getSavedFiltersDb();
  const map = new Map(filters.map((f) => [f.id, f]));
  const reordered: SavedFilter[] = body.orderedIds
    .map((id, idx) => {
      const f = map.get(id);
      return f ? { ...f, order: idx } : null;
    })
    .filter((f): f is SavedFilter => f !== null);
  setSavedFiltersDb(reordered);
  return NextResponse.json(reordered);
}
