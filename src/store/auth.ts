"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { AuthUser, StoredUser } from "./types";

/** Seed admin account — credentials are documented in the README. */
export const DEMO_ADMIN: StoredUser = {
  id: "admin",
  fullName: "Demo Admin",
  email: "admin@visitdenmarkpro.demo",
  password: "demo1234",
  phone: "+45 70 20 00 00",
  nationality: "Denmark",
  loyaltyPoints: 4200,
  isAdmin: true,
  twoFactor: false,
  notifications: { email: true, sms: false, deals: true },
  createdAt: "2026-01-01",
};

const DEMO_USER: StoredUser = {
  id: "user-demo",
  fullName: "Freja Jensen",
  email: "freja@example.com",
  password: "demo1234",
  phone: "+45 22 33 44 55",
  nationality: "Denmark",
  loyaltyPoints: 850,
  isAdmin: false,
  twoFactor: false,
  notifications: { email: true, sms: true, deals: true },
  createdAt: "2026-02-14",
};

function uid(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

interface SignupInput {
  fullName: string;
  email: string;
  password: string;
  phone?: string;
  nationality?: string;
}

interface AuthState {
  users: StoredUser[];
  currentUserId: string | null;
  ensureSeed: () => void;
  signup: (input: SignupInput) => { ok: boolean; error?: string };
  login: (email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  updateProfile: (patch: Partial<AuthUser>) => void;
  addLoyalty: (points: number) => void;
  toggleAdmin: (id: string) => void;
  toggleSuspend: (id: string) => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      users: [],
      currentUserId: null,

      ensureSeed: () => {
        const users = get().users;
        const patch: StoredUser[] = [];
        if (!users.some((u) => u.email === DEMO_ADMIN.email))
          patch.push(DEMO_ADMIN);
        if (!users.some((u) => u.email === DEMO_USER.email))
          patch.push(DEMO_USER);
        if (patch.length) set({ users: [...patch, ...users] });
      },

      signup: (input) => {
        const email = input.email.trim().toLowerCase();
        if (get().users.some((u) => u.email === email))
          return { ok: false, error: "An account with that email exists." };
        const user: StoredUser = {
          id: uid("user"),
          fullName: input.fullName.trim(),
          email,
          password: input.password,
          phone: input.phone,
          nationality: input.nationality,
          loyaltyPoints: 100, // welcome bonus
          isAdmin: false,
          twoFactor: false,
          notifications: { email: true, sms: false, deals: true },
          createdAt: new Date().toISOString().slice(0, 10),
        };
        set((s) => ({ users: [...s.users, user], currentUserId: user.id }));
        return { ok: true };
      },

      login: (email, password) => {
        const e = email.trim().toLowerCase();
        const user = get().users.find((u) => u.email === e);
        if (!user || user.password !== password)
          return { ok: false, error: "Incorrect email or password." };
        if (user.suspended)
          return { ok: false, error: "This account has been suspended." };
        set({ currentUserId: user.id });
        return { ok: true };
      },

      logout: () => set({ currentUserId: null }),

      updateProfile: (patch) =>
        set((s) => ({
          users: s.users.map((u) =>
            u.id === s.currentUserId ? { ...u, ...patch } : u
          ),
        })),

      addLoyalty: (points) =>
        set((s) => ({
          users: s.users.map((u) =>
            u.id === s.currentUserId
              ? { ...u, loyaltyPoints: u.loyaltyPoints + points }
              : u
          ),
        })),

      toggleAdmin: (id) =>
        set((s) => ({
          users: s.users.map((u) =>
            u.id === id ? { ...u, isAdmin: !u.isAdmin } : u
          ),
        })),

      toggleSuspend: (id) =>
        set((s) => ({
          users: s.users.map((u) =>
            u.id === id ? { ...u, suspended: !u.suspended } : u
          ),
        })),
    }),
    { name: "vdp:auth", storage: createJSONStorage(() => localStorage) }
  )
);

/** Current logged-in user (or null). */
export function useCurrentUser(): StoredUser | null {
  return useAuth((s) => s.users.find((u) => u.id === s.currentUserId) ?? null);
}
