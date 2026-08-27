import { Customer } from "./types";

const firstNames = [
  "Aditi", "Brandon", "Chloe", "Daniel", "Esha", "Felix", "Grace", "Henry",
  "Isla", "Jacob", "Kavya", "Liam", "Mira", "Nathan", "Olivia", "Pranav",
  "Quinn", "Riya", "Samuel", "Talia", "Uma", "Victor", "Willow", "Xander", "Yuki", "Zoya",
];
const lastNames = [
  "Anand", "Bishop", "Cortez", "Desai", "Ellison", "Fenwick", "Gupta",
  "Harrington", "Ingram", "Joshi", "Kessler", "Lindqvist", "Mehta", "Novak",
  "Osei", "Patel", "Quintana", "Rees", "Sharma", "Thompson", "Varga", "Whitfield",
];
const companies = [
  "Northgate Analytics", "Vantage Cloud", "Silverline Systems", "Bluepeak Software",
  "Ironwood Technologies", "Crestpoint Labs", "Openfield Data", "Redwing Digital",
  "Clearwater SaaS", "Ashford Networks",
];
const domains = ["gmail.com", "outlook.com", "workmail.com", "techmail.io", "hey.com"];

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function pick<T>(arr: T[], rnd: () => number): T {
  return arr[Math.floor(rnd() * arr.length)];
}

function randomDate(rnd: () => number, startYear = 2024, endYear = 2025): string {
  const start = new Date(startYear, 0, 1).getTime();
  const end = new Date(endYear, 11, 31).getTime();
  const t = start + rnd() * (end - start);
  return new Date(t).toISOString();
}

export function generateCustomers(count = 150): Customer[] {
  const rnd = seededRandom(19);
  const customers: Customer[] = [];
  for (let i = 0; i < count; i++) {
    const first = pick(firstNames, rnd);
    const last = pick(lastNames, rnd);
    const name = `${first} ${last}`;
    const company = pick(companies, rnd);
    const domain = pick(domains, rnd);
    const email = `${first.toLowerCase()}.${last.toLowerCase()}${i}@${domain}`;
    const phone = `+1 (${200 + Math.floor(rnd() * 700)}) ${100 + Math.floor(rnd() * 800)}-${1000 + Math.floor(rnd() * 8999)}`;
    const status = rnd() > 0.4 ? "active" : "inactive";
    const lastContact = randomDate(rnd);
    const createdAt = randomDate(rnd, 2022, 2024);
    customers.push({
      id: `rec_${i + 1}`,
      name,
      email,
      phone,
      company,
      status,
      lastContact,
      notes: "",
      createdAt,
      order: i,
    });
  }
  return customers;
}

export const ALL_COMPANIES = companies;
