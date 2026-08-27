import { Customer, SavedFilter } from "./types";
import { generateCustomers } from "./seed-data";

// Module-level in-memory store. Persists across requests within the same
// server process (fine for a take-home / demo app without a real database).
declare global {
  // eslint-disable-next-line no-var
  var __crm_customers: Customer[] | undefined;
  // eslint-disable-next-line no-var
  var __crm_saved_filters: SavedFilter[] | undefined;
}

export function getCustomersDb(): Customer[] {
  if (!global.__crm_customers) {
    global.__crm_customers = generateCustomers(150);
  }
  return global.__crm_customers;
}

export function setCustomersDb(customers: Customer[]) {
  global.__crm_customers = customers;
}

export function getSavedFiltersDb(): SavedFilter[] {
  if (!global.__crm_saved_filters) {
    global.__crm_saved_filters = [
      {
        id: "sf_1",
        name: "Active Customers",
        order: 0,
        filters: { status: ["active"], companies: [], phone: "", emailContains: "" },
      },
      {
        id: "sf_2",
        name: "Inactive Leads",
        order: 1,
        filters: { status: ["inactive"], companies: [], phone: "", emailContains: "" },
      },
      {
        id: "sf_3",
        name: "Recent Contacts",
        order: 2,
        filters: {
          status: [],
          companies: [],
          dateFrom: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().slice(0, 10),
          dateTo: new Date().toISOString().slice(0, 10),
          phone: "",
          emailContains: "",
        },
      },
    ];
  }
  return global.__crm_saved_filters;
}

export function setSavedFiltersDb(filters: SavedFilter[]) {
  global.__crm_saved_filters = filters;
}
