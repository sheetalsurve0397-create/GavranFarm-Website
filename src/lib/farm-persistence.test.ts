import { describe, it, expect } from "vitest";
import { emptyFarm, farmSchema, incubatorSchema } from "./farm";

describe("Permanent farm documents", () => {
  it("loads earlier records without losing existing eggs or batches", () => {
    const old = {
      eggs: [{ date: "2026-12-02", eggs: 148, broken: 2 }],
      feeds: emptyFarm().feeds,
      batches: [],
      bills: [],
    };
    const loaded = farmSchema.parse(old);
    expect(loaded.eggs).toEqual(old.eggs);
    expect(loaded.incubators).toEqual([]);
    expect(loaded.expenses).toEqual([]);
  });
  it("round trips every requested module including early access", () => {
    const records = {
      ...emptyFarm(),
      batches: [
        {
          id: "B1",
          birds: 250,
          startDate: "2026-12-02",
          vaccine: "IBD",
          dueDate: "2026-12-09",
          done: false,
        },
      ],
      eggs: [{ date: "2026-12-02", eggs: 148, broken: 2 }],
      incubators: [{ id: "I1", date: "2026-12-02", eggs: 100, hatched: 90 }],
      feeds: [
        { id: "starter", kg: 12, capacity: 200 },
        { id: "finisher", kg: 0, capacity: 200 },
        { id: "maize", kg: 0, capacity: 500 },
      ],
      feedLogs: [{ id: "F1", date: "2026-12-02", feedId: "starter", kg: 12, type: "purchase" }],
      bills: [
        {
          id: "S1",
          date: "2026-12-02",
          customer: "Test Farmer",
          place: "Patan",
          productId: "eggs",
          quantity: 10,
          unit: "pcs",
          rate: 12,
          paid: 80,
        },
      ],
      expenses: [{ id: "E1", date: "2026-12-02", description: "Feed", amount: 40 }],
      leads: [
        {
          id: "L1",
          name: "Test Farmer",
          email: "farmer@example.com",
          phone: "9185266472",
          plan: "monthly",
          consent: true,
        },
      ],
    };
    expect(farmSchema.parse(JSON.parse(JSON.stringify(records)))).toEqual(records);
  });
  it("rejects hatched chick counts above eggs set", () => {
    expect(
      incubatorSchema.safeParse({ id: "I1", date: "2026-12-02", eggs: 10, hatched: 11 }).success,
    ).toBe(false);
  });
  it("rejects duplicate incubator IDs to prevent accidental overwrites", () => {
    const r = { id: "I1", date: "2026-12-02", eggs: 10, hatched: 2 };
    expect(farmSchema.safeParse({ ...emptyFarm(), incubators: [r, r] }).success).toBe(false);
  });
  it("requires consent before saving early access registration", () => {
    expect(
      farmSchema.safeParse({
        ...emptyFarm(),
        leads: [
          {
            id: "L1",
            name: "Test",
            email: "test@example.com",
            phone: "9185266472",
            plan: "monthly",
            consent: false,
          },
        ],
      }).success,
    ).toBe(false);
  });
});
