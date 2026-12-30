# Security Specification — GavRan Farm Reviews (Firestore)

## 1. Data Invariants
1. **Default Deny**: All paths not explicitly matched deny both read and write access.
2. **Moderation Isolation**: Public `get` and `list` operations on `/reviews/{reviewId}` are allowed **only** when `resource.data.status == 'approved'`. Unapproved (`pending`) reviews are readable only by the verified owner/admin.
3. **Forced Pending Submissions**: Public `create` on `/reviews/{reviewId}` must set `status == 'pending'`, include only the exact allowed keys (`name`, `place`, `rating`, `comment`, `status`, `createdAt`), pass strict type and size bounds (`name` 1–80, `place` 1–80, `rating` integer 1–5, `comment` 3–1000), and use `request.time` for `createdAt`.
4. **Immutable Content & Server Timestamps**: During `update`, only `status` and `approvedAt` may change. `name`, `place`, `rating`, `comment`, and `createdAt` remain immutable.
5. **Owner-Only Moderation**: Only a signed-in user with `request.auth.token.email_verified == true` and either the bootstrapped owner email (`sheetalsurve0397@gmail.com`) or an existing `/admins/{uid}` document can read pending reviews, update moderation status, or delete reviews.
6. **Path Variable Hardening**: Every single-document operation (`get`, `create`, `update`, `delete`) validates document IDs via `isValidId()` (`^[a-zA-Z0-9_\-]+$`, length `<= 128`).
7. **No Client Role Escalation**: `/admins/{adminUid}` forbids all client `list`, `create`, `update`, and `delete` operations.

## 2. "Dirty Dozen" Attack Payloads (All Must Fail with PERMISSION_DENIED)
1. **Self-Approved Create**: Public creates a review with `status: "approved"`.
2. **Shadow Field Injection on Create**: Public creates a review with an extra key `isAdmin: true` or `verified: true`.
3. **Client Timestamp Forgery**: Public creates a review with a backdated `createdAt` instead of `serverTimestamp()`.
4. **Oversized Comment (Denial of Wallet)**: Public creates a review with a 5,000-character `comment`.
5. **Invalid Rating Type / Range**: Public creates a review with `rating: 6` or `rating: 0` or `rating: "5"`.
6. **ID Poisoning**: Public creates a review with document ID containing invalid characters or length > 128.
7. **Pending Review Scraping**: Unauthenticated visitor or non-owner runs `list` on `/reviews` without `where('status', '==', 'approved')` or `get` on a pending review.
8. **Email Spoofing**: Authenticated user with email `sheetalsurve0397@gmail.com` and `email_verified: false` tries to list pending reviews or delete a review.
9. **Unauthorized Approve**: Non-owner authenticated user tries to update a review's `status` from `"pending"` to `"approved"`.
10. **Unauthorized Delete**: Unauthenticated visitor or non-owner tries to delete an approved or pending review.
11. **Content Tampering on Update**: Even an update attempting to alter `comment`, `name`, `place`, `rating`, or `createdAt` must fail.
12. **Admin Role Self-Assignment**: Non-owner tries to `create` `/admins/{theirUid}` to grant themselves moderation rights.
