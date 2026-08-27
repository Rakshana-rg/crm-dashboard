import { NextRequest, NextResponse } from "next/server";
import { getCustomersDb, setCustomersDb } from "@/lib/db";
import { Customer, CustomerStatus, SortDirection, SortField } from "@/lib/types";

function matchesFilters(c: Customer, params: URLSearchParams): boolean {
  const search = params.get("search")?.toLowerCase().trim();
  if (search) {
    const hay = `${c.name} ${c.email} ${c.company}`.toLowerCase();
    if (!hay.includes(search)) return false;
  }

  const status = params.getAll("status") as CustomerStatus[];
  if (status.length && !status.includes(c.status)) return false;

  const companies = params.getAll("company");
  if (companies.length && !companies.includes(c.company)) return false;

  const dateFrom = params.get("dateFrom");
  const dateTo = params.get("dateTo");
  if (dateFrom && new Date(c.lastContact) < new Date(dateFrom)) return false;
  if (dateTo && new Date(c.lastContact) > new Date(dateTo + "T23:59:59")) return false;

  const phone = params.get("phone")?.trim();
  if (phone && !c.phone.replace(/\D/g, "").includes(phone.replace(/\D/g, ""))) return false;

  const emailContains = params.get("emailContains")?.trim().toLowerCase();
  if (emailContains && !c.email.toLowerCase().includes(emailContains)) return false;

  return true;
}

export async function GET(req: NextRequest) {
  await new Promise((r) => setTimeout(r, 300)); // simulate network latency
  const params = req.nextUrl.searchParams;
  const page = parseInt(params.get("page") || "1", 10);
  const pageSize = parseInt(params.get("pageSize") || "10", 10);
  const sortField = (params.get("sortField") as SortField) || "name";
  const sortDir = (params.get("sortDir") as SortDirection) || "asc";

  let items = getCustomersDb().filter((c) => matchesFilters(c, params));

  items = [...items].sort((a, b) => {
    let av: string | number = a[sortField];
    let bv: string | number = b[sortField];
    if (sortField === "lastContact") {
      av = new Date(a.lastContact).getTime();
      bv = new Date(b.lastContact).getTime();
    } else {
      av = String(av).toLowerCase();
      bv = String(bv).toLowerCase();
    }
    if (av < bv) return sortDir === "asc" ? -1 : 1;
    if (av > bv) return sortDir === "asc" ? 1 : -1;
    return 0;
  });

  const total = items.length;
  const start = (page - 1) * pageSize;
  const pageItems = items.slice(start, start + pageSize);

  return NextResponse.json({
    data: pageItems,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  });
}

export async function POST(req: NextRequest) {
  await new Promise((r) => setTimeout(r, 300));
  const body = await req.json();

  if (!body.name || !body.email) {
    return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
  }

  const customers = getCustomersDb();
  const newCustomer: Customer = {
    id: `cust_${Date.now()}`,
    name: body.name,
    email: body.email,
    phone: body.phone || "",
    company: body.company || "",
    status: body.status === "inactive" ? "inactive" : "active",
    lastContact: body.lastContact || new Date().toISOString(),
    notes: body.notes || "",
    createdAt: new Date().toISOString(),
    order: customers.length,
  };
  setCustomersDb([newCustomer, ...customers]);
  return NextResponse.json(newCustomer, { status: 201 });
}
