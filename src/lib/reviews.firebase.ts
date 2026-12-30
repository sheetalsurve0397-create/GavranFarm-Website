import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type Timestamp,
} from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "./firebase";
import { pendingReview, type PublicReview, type ReviewInput } from "./reviews";

const REVIEWS_COLLECTION = "reviews";

export type ManagedReview = PublicReview & {
  status: "pending" | "approved";
  approved_at: string | null;
};

type FirestoreReviewData = {
  name?: unknown;
  place?: unknown;
  rating?: unknown;
  comment?: unknown;
  status?: unknown;
  createdAt?: Timestamp | null;
  approvedAt?: Timestamp | null;
};

function toIsoString(value: unknown): string {
  if (
    value &&
    typeof value === "object" &&
    "toDate" in value &&
    typeof (value as { toDate: unknown }).toDate === "function"
  ) {
    const date = (value as Timestamp).toDate();
    return Number.isNaN(date.getTime()) ? new Date(0).toISOString() : date.toISOString();
  }
  if (typeof value === "string") return value;
  return new Date(0).toISOString();
}

function mapReviewDoc(id: string, data: FirestoreReviewData): ManagedReview {
  return {
    id,
    name: typeof data.name === "string" ? data.name : "",
    place: typeof data.place === "string" ? data.place : "",
    rating: typeof data.rating === "number" ? data.rating : 5,
    comment: typeof data.comment === "string" ? data.comment : "",
    status: data.status === "approved" ? "approved" : "pending",
    created_at: toIsoString(data.createdAt),
    approved_at: data.approvedAt ? toIsoString(data.approvedAt) : null,
  };
}

function sortByCreatedDesc<T extends { created_at: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
}

export async function fetchApprovedReviews(): Promise<PublicReview[]> {
  if (typeof window === "undefined") return [];
  try {
    const q = query(
      collection(db, REVIEWS_COLLECTION),
      where("status", "==", "approved"),
      limit(50),
    );
    const snapshot = await getDocs(q);
    const mapped = snapshot.docs.map((docSnap) => {
      const item = mapReviewDoc(docSnap.id, docSnap.data() as FirestoreReviewData);
      return {
        id: item.id,
        name: item.name,
        place: item.place,
        rating: item.rating,
        comment: item.comment,
        created_at: item.created_at,
      };
    });
    return sortByCreatedDesc(mapped);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, REVIEWS_COLLECTION);
  }
}

export async function submitPendingReview(input: ReviewInput): Promise<void> {
  const validated = pendingReview(input);
  try {
    await addDoc(collection(db, REVIEWS_COLLECTION), {
      name: validated.name,
      place: validated.place,
      rating: validated.rating,
      comment: validated.comment,
      status: validated.status,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, REVIEWS_COLLECTION);
  }
}

export async function fetchAllReviewsForOwner(): Promise<ManagedReview[]> {
  try {
    const q = query(collection(db, REVIEWS_COLLECTION), limit(100));
    const snapshot = await getDocs(q);
    const mapped = snapshot.docs.map((docSnap) =>
      mapReviewDoc(docSnap.id, docSnap.data() as FirestoreReviewData),
    );
    return sortByCreatedDesc(mapped);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, REVIEWS_COLLECTION);
  }
}

export async function approveReview(id: string): Promise<void> {
  const path = `${REVIEWS_COLLECTION}/${id}`;
  try {
    await updateDoc(doc(db, REVIEWS_COLLECTION, id), {
      status: "approved",
      approvedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function hideReview(id: string): Promise<void> {
  const path = `${REVIEWS_COLLECTION}/${id}`;
  try {
    await updateDoc(doc(db, REVIEWS_COLLECTION, id), {
      status: "pending",
      approvedAt: null,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteReview(id: string): Promise<void> {
  const path = `${REVIEWS_COLLECTION}/${id}`;
  try {
    await deleteDoc(doc(db, REVIEWS_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
