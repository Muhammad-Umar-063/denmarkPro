import type { Metadata } from "next";

import { RequireAuth } from "@/components/auth/route-guard";
import { AdminClient } from "@/components/admin/admin-client";

export const metadata: Metadata = {
  title: "Admin",
  description: "VisitDenmark Pro admin dashboard — analytics, content, bookings and users.",
};

export default function AdminPage() {
  return (
    <RequireAuth admin>
      <AdminClient />
    </RequireAuth>
  );
}
