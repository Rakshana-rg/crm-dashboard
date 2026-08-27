import { NextRequest, NextResponse } from "next/server";
import { getCustomersDb, setCustomersDb } from "@/lib/db";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const customer = getCustomersDb().find((c) => c.id === id);
  if (!customer) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(customer);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await new Promise((r) => setTimeout(r, 300));
  const { id } = await params;
  const body = await req.json();
  const customers = getCustomersDb();
  const idx = customers.findIndex((c) => c.id === id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (body.email !== undefined && !/^\S+@\S+\.\S+$/.test(body.email)) {
    return NextResponse.json({ error: "Invalid email format." }, { status: 400 });
  }

  const updated = { ...customers[idx], ...body, id };
  const next = [...customers];
  next[idx] = updated;
  setCustomersDb(next);
  return NextResponse.json(updated);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await new Promise((r) => setTimeout(r, 300));
  const { id } = await params;
  const customers = getCustomersDb();
  const next = customers.filter((c) => c.id !== id);
  if (next.length === customers.length) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  setCustomersDb(next);
  return NextResponse.json({ success: true });
}
