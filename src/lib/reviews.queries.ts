import { queryOptions } from "@tanstack/react-query";
import { listApprovedReviews } from "./reviews.functions";

export const approvedReviewsQuery = () =>
  queryOptions({ queryKey: ["reviews", "approved"], queryFn: () => listApprovedReviews() });
