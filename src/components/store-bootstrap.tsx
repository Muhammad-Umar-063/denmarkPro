"use client";

import * as React from "react";
import { useAuth } from "@/store/auth";
import { useBookings } from "@/store/bookings";

/** Seeds the demo admin/user accounts and sample bookings on first load. */
export function StoreBootstrap() {
  React.useEffect(() => {
    useAuth.getState().ensureSeed();
    useBookings.getState().ensureSeed();
  }, []);
  return null;
}
