"use client";

import * as React from "react";
import { useRouter, usePathname } from "next/navigation";
import { Loader2 } from "lucide-react";

import { useCurrentUser } from "@/store/auth";
import { useHydrated } from "@/store/use-hydrated";
import { Container } from "@/components/common/container";

function GuardLoading({ text = "Loading…" }: { text?: string }) {
  return (
    <Container className="grid min-h-[60vh] place-items-center">
      <span className="flex items-center gap-2 text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin text-danish-red" />
        {text}
      </span>
    </Container>
  );
}

/** Client-side route protection. Redirects to /login (or /dashboard for non-admins). */
export function RequireAuth({
  children,
  admin = false,
}: {
  children: React.ReactNode;
  admin?: boolean;
}) {
  const hydrated = useHydrated();
  const user = useCurrentUser();
  const router = useRouter();
  const pathname = usePathname();

  React.useEffect(() => {
    if (!hydrated) return;
    if (!user) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    } else if (admin && !user.isAdmin) {
      router.replace("/dashboard");
    }
  }, [hydrated, user, admin, router, pathname]);

  if (!hydrated) return <GuardLoading />;
  if (!user) return <GuardLoading text="Redirecting to login…" />;
  if (admin && !user.isAdmin)
    return <GuardLoading text="Admins only — redirecting…" />;
  return <>{children}</>;
}
