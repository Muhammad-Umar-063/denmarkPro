"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { ContentRecord, ContentEntity, ContentStatus } from "./types";

interface ContentState {
  records: ContentRecord[];
  /** Insert or update a record (keyed by `${entity}:${id}`). */
  upsert: (record: ContentRecord) => void;
  setStatus: (key: string, status: ContentStatus) => void;
  remove: (key: string) => void;
  get: (key: string) => ContentRecord | undefined;
}

export const useContent = create<ContentState>()(
  persist(
    (set, get) => ({
      records: [],
      upsert: (record) =>
        set((s) => {
          const exists = s.records.some((r) => r.key === record.key);
          const updated = { ...record, updatedAt: new Date().toISOString() };
          return {
            records: exists
              ? s.records.map((r) => (r.key === record.key ? updated : r))
              : [updated, ...s.records],
          };
        }),
      setStatus: (key, status) =>
        set((s) => ({
          records: s.records.map((r) =>
            r.key === key
              ? { ...r, status, updatedAt: new Date().toISOString() }
              : r
          ),
        })),
      remove: (key) =>
        set((s) => ({ records: s.records.filter((r) => r.key !== key) })),
      get: (key) => get().records.find((r) => r.key === key),
    }),
    { name: "vdp:content", storage: createJSONStorage(() => localStorage) }
  )
);

export function contentKey(entity: ContentEntity, id: string): string {
  return `${entity}:${id}`;
}
