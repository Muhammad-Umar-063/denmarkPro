"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { UserReview, ReviewStatus } from "./types";

interface NewReviewInput
  extends Omit<UserReview, "id" | "createdAt" | "status"> {
  status?: ReviewStatus;
}

interface ReviewsState {
  reviews: UserReview[];
  addReview: (input: NewReviewInput) => void;
  remove: (id: string) => void;
}

export const useReviews = create<ReviewsState>()(
  persist(
    (set) => ({
      reviews: [],
      addReview: (input) =>
        set((s) => ({
          reviews: [
            {
              ...input,
              id: `rv-${Math.random().toString(36).slice(2, 9)}`,
              status: input.status ?? "pending",
              createdAt: new Date().toISOString().slice(0, 10),
            },
            ...s.reviews,
          ],
        })),
      remove: (id) =>
        set((s) => ({ reviews: s.reviews.filter((r) => r.id !== id) })),
    }),
    { name: "vdp:reviews", storage: createJSONStorage(() => localStorage) }
  )
);
