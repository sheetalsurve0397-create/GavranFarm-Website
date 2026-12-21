import { z } from "zod";

export const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((s) => {
    const d = new Date(s + "T00:00:00Z");
    return !Number.isNaN(d.valueOf()) && d.toISOString().slice(0, 10) === s;
  });
const count = z.number().int().min(0).max(1000000);
const amount = z.number().min(0).max(100000000);
export const eggSchema = z
  .object({ date: dateSchema, eggs: count, broken: count })
  .refine((r) => r.broken <= r.eggs);
export const feedSchema = z
  .object({
    id: z.enum(["starter", "finisher", "maize"]),
    kg: amount,
    capacity: z.number().positive().max(100000000),
  })
  .refine((r) => r.kg <= r.capacity);
export const batchSchema = z.object({
  id: z.string().trim().min(1).max(40),
  birds: count,
  startDate: dateSchema.optional(),
  vaccine: z.string().trim().min(1).max(100),
  dueDate: dateSchema,
  done: z.boolean(),
});
export const billSchema = z
  .object({
    id: z.string().min(1).max(50),
    date: dateSchema,
    customer: z.string().trim().min(1).max(80),
    place: z.string().trim().max(100),
    productId: z.string().max(40),
    quantity: z.number().positive().max(1000000),
    unit: z.enum(["pcs", "kg", "g"]),
    rate: amount,
    paid: amount,
  })
  .refine((r) => r.paid <= billTotal(r));
export const incubatorSchema = z
  .object({ id: z.string().trim().min(1).max(40), date: dateSchema, eggs: count, hatched: count })
  .refine((r) => r.hatched <= r.eggs);
export const expenseSchema = z.object({
  id: z.string().min(1),
  date: dateSchema,
  description: z.string().trim().min(1).max(100),
  amount,
});
export const feedLogSchema = z.object({
  id: z.string().min(1),
  date: dateSchema,
  feedId: z.enum(["starter", "finisher", "maize"]),
  kg: z.number().positive().max(100000000),
  type: z.enum(["purchase", "usage"]),
});
export const leadSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1).max(80),
  email: z.string().email().max(150),
  phone: z.string().regex(/^\+?[0-9\s-]{10,20}$/),
  plan: z.enum(["monthly", "yearly"]),
  consent: z.literal(true),
});
export const farmSchema = z
  .object({
    eggs: z.array(eggSchema).max(2000),
    feeds: z.array(feedSchema).length(3),
    batches: z.array(batchSchema).max(500),
    bills: z.array(billSchema).max(2000),
    incubators: z.array(incubatorSchema).max(500).default([]),
    expenses: z.array(expenseSchema).max(2000).default([]),
    feedLogs: z.array(feedLogSchema).max(4000).default([]),
    leads: z.array(leadSchema).max(1).default([]),
  })
  .superRefine((data, ctx) => {
    for (const rows of [
      data.eggs.map((r) => r.date),
      data.feeds.map((r) => r.id),
      data.batches.map((r) => r.id),
      data.bills.map((r) => r.id),
      data.incubators.map((r) => r.id),
      data.expenses.map((r) => r.id),
      data.feedLogs.map((r) => r.id),
    ])
      if (new Set(rows).size !== rows.length)
        ctx.addIssue({ code: "custom", message: "Duplicate record" });
  });
export type FarmData = z.infer<typeof farmSchema>;
export type Bill = z.infer<typeof billSchema>;
export function billTotal(b: { quantity: number; rate: number }) {
  return Math.round(b.quantity * b.rate * 100) / 100;
}
export function billDue(b: { quantity: number; rate: number; paid: number }) {
  return Math.max(0, Math.round((billTotal(b) - b.paid) * 100) / 100);
}
export function toKg(value: number, unit: "kg" | "g") {
  return unit === "g" ? value / 1000 : value;
}
export function dateOffset(date: string, offset: number) {
  const d = new Date(date + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toISOString().slice(0, 10);
}
export function chartData(rows: FarmData["eggs"], days: 7 | 30, today: string) {
  return Array.from({ length: days }, (_, i) => {
    const date = dateOffset(today, i - days + 1);
    const r = rows.find((r) => r.date === date);
    return { date, eggs: (r?.eggs ?? 0) - (r?.broken ?? 0), broken: r?.broken ?? 0 };
  });
}
export function vaccineStatus(batch: FarmData["batches"][number], today: string) {
  if (batch.done) return "done";
  if (batch.dueDate < today) return "overdue";
  if (batch.dueDate === today) return "today";
  return batch.dueDate <= dateOffset(today, 7) ? "soon" : "scheduled";
}
export function emptyFarm(): FarmData {
  return {
    eggs: [],
    feeds: [
      { id: "starter", kg: 0, capacity: 200 },
      { id: "finisher", kg: 0, capacity: 200 },
      { id: "maize", kg: 0, capacity: 500 },
    ],
    batches: [],
    bills: [],
    incubators: [],
    expenses: [],
    feedLogs: [],
    leads: [],
  };
}
export function demoFarm(today: string): FarmData {
  return {
    ...emptyFarm(),
    eggs: Array.from({ length: 30 }, (_, i) => ({
      date: dateOffset(today, i - 29),
      eggs: 118 + ((i * 7) % 28),
      broken: 2 + (i % 4),
    })),
    feeds: [
      { id: "starter", kg: 85, capacity: 200 },
      { id: "finisher", kg: 120, capacity: 200 },
      { id: "maize", kg: 320, capacity: 500 },
    ],
    batches: [
      { id: "B-101", birds: 180, vaccine: "Ranikhet", dueDate: dateOffset(today, 3), done: false },
      { id: "B-102", birds: 250, vaccine: "IBD", dueDate: today, done: false },
      { id: "B-103", birds: 140, vaccine: "Ranikhet", dueDate: dateOffset(today, -2), done: true },
    ],
    bills: [
      {
        id: "DEMO-001",
        date: today,
        customer: "Sample Customer",
        place: "Patan",
        productId: "desi-eggs",
        quantity: 30,
        unit: "pcs",
        rate: 12,
        paid: 100,
      },
    ],
  };
}
