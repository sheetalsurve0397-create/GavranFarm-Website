import { z } from "zod";

/** Rules for a customer review submitted from the homepage. */
export const reviewSchema = z.object({
  name: z.string().trim().min(1).max(80),
  place: z.string().trim().min(1).max(80),
  rating: z.number().int().min(1).max(5),
  comment: z.string().trim().min(3).max(1000),
});

export type ReviewInput = z.infer<typeof reviewSchema>;

export type PublicReview = {
  id: string;
  name: string;
  place: string;
  rating: number;
  comment: string;
  created_at: string;
};

/** Number of reviews still waiting for the admin. */
export function countPending(reviews: { status: string }[]): number {
  return reviews.filter((r) => r.status === "pending").length;
}

/** Always force public submissions into the moderation queue. */
export function pendingReview(input: ReviewInput) {
  return { ...reviewSchema.parse(input), status: "pending" as const };
}
