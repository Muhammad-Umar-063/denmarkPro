import type { Metadata } from "next";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

import { AuthForm } from "@/components/auth/auth-form";
import { Container } from "@/components/common/container";

export const metadata: Metadata = { title: "Sign up" };

function AuthFallback() {
  return (
    <Container className="grid min-h-[60vh] place-items-center">
      <span className="flex items-center gap-2 text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin text-danish-red" />
        Loading…
      </span>
    </Container>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<AuthFallback />}>
      <AuthForm mode="signup" />
    </Suspense>
  );
}
