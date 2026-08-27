import { NextRequest, NextResponse } from "next/server";
import { getSavedFiltersDb, setSavedFiltersDb } from "@/lib/db";

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const filters = getSavedFiltersDb();
  setSavedFiltersDb(filters.filter((f) => f.id !== id));
  return NextResponse.json({ success: true });
}
