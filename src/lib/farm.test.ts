import { describe, it, expect } from "vitest";
import {
  chartData,
  toKg,
  billTotal,
  billDue,
  eggSchema,
  farmSchema,
  emptyFarm,
  vaccineStatus,
} from "./farm";
describe("Farm calculations", () => {
  it("shows exactly 7 days ending today with broken eggs excluded from good eggs", () => {
    const rows = chartData([{ date: "2026-11-27", eggs: 100, broken: 4 }], 7, "2026-11-27");
    expect(rows).toHaveLength(7);
    expect(rows[0]?.date).toBe("2026-11-21");
    expect(rows[6]).toEqual({ date: "2026-11-27", eggs: 96, broken: 4 });
  });
  it("shows exactly 30 days across a month boundary", () => {
    const rows = chartData([], 30, "2026-11-10");
    expect(rows).toHaveLength(30);
    expect(rows[0]?.date).toBe("2026-10-12");
    expect(rows[29]?.date).toBe("2026-11-10");
  });
  it("converts grams to kilograms without changing kg", () => {
    expect(toKg(750, "g")).toBe(0.75);
    expect(toKg(2.5, "kg")).toBe(2.5);
  });
  it("calculates bill total and unpaid balance", () => {
    expect(billTotal({ quantity: 30, rate: 12 })).toBe(360);
    expect(billDue({ quantity: 30, rate: 12, paid: 100 })).toBe(260);
  });
  it("rejects broken egg counts above production", () => {
    expect(eggSchema.safeParse({ date: "2026-11-27", eggs: 10, broken: 11 }).success).toBe(false);
  });
  it("marks vaccination dates overdue, today, next week or completed", () => {
    const b = { id: "B1", birds: 100, vaccine: "IBD", dueDate: "2026-11-26", done: false };
    expect(vaccineStatus(b, "2026-11-27")).toBe("overdue");
    expect(vaccineStatus({ ...b, dueDate: "2026-11-27" }, "2026-11-27")).toBe("today");
    expect(vaccineStatus({ ...b, dueDate: "2026-12-04" }, "2026-11-27")).toBe("soon");
    expect(vaccineStatus({ ...b, done: true }, "2026-11-27")).toBe("done");
  });
  it("starts private records without fictional eggs, customers or batches", () => {
    const d = emptyFarm();
    expect(d.eggs).toEqual([]);
    expect(d.bills).toEqual([]);
    expect(d.batches).toEqual([]);
    expect(farmSchema.safeParse(d).success).toBe(true);
  });
});
