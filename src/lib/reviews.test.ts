import { describe, expect, it } from "vitest";
import { countPending, reviewSchema, pendingReview } from "./reviews";

const base = { name: "Ramesh", place: "Patan", rating: 5, comment: "Very fresh eggs" };

describe("review rules", () => {
  it("new reviews are pending even if a caller supplies approved status", () => {
    expect(pendingReview({ ...base, status: "approved" } as typeof base).status).toBe("pending");
  });
  it("accepts a star rating from 1 to 5", () => {
    expect(reviewSchema.safeParse({ ...base, rating: 1 }).success).toBe(true);
    expect(reviewSchema.safeParse({ ...base, rating: 5 }).success).toBe(true);
  });

  it("rejects a rating of 0 or 6", () => {
    expect(reviewSchema.safeParse({ ...base, rating: 0 }).success).toBe(false);
    expect(reviewSchema.safeParse({ ...base, rating: 6 }).success).toBe(false);
  });

  it("requires a name and village/city", () => {
    expect(reviewSchema.safeParse({ ...base, name: "  " }).success).toBe(false);
    expect(reviewSchema.safeParse({ ...base, place: "" }).success).toBe(false);
  });

  it("the badge counts only pending reviews", () => {
    expect(
      countPending([{ status: "pending" }, { status: "approved" }, { status: "pending" }]),
    ).toBe(2);
  });
});
