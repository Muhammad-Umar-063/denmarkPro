"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
  Mail,
  Lock,
  User,
  Phone,
  MapPin,
  Loader2,
  LogIn,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import { useAuth, useCurrentUser } from "@/store/auth";
import { useHydrated } from "@/store/use-hydrated";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { img, PHOTOS } from "@/lib/images";
import { cn } from "@/lib/utils";

interface AuthFormProps {
  mode: "login" | "signup";
}

const SOCIALS = ["Google", "Apple", "Facebook"] as const;

export function AuthForm({ mode }: AuthFormProps) {
  const hydrated = useHydrated();
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next");

  const login = useAuth((s) => s.login);
  const signup = useAuth((s) => s.signup);
  const currentUser = useCurrentUser();

  const isSignup = mode === "signup";

  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [nationality, setNationality] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  // If already logged in (e.g. revisiting /login), bounce to the right place.
  React.useEffect(() => {
    if (!hydrated || !currentUser) return;
    if (next) router.replace(next);
    else router.replace(currentUser.isAdmin ? "/admin" : "/dashboard");
  }, [hydrated, currentUser, next, router]);

  function redirectAfterAuth(isAdmin: boolean) {
    if (next) router.replace(next);
    else router.replace(isAdmin ? "/admin" : "/dashboard");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    if (isSignup) {
      const res = signup({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        phone: phone.trim() || undefined,
        nationality: nationality.trim() || undefined,
      });
      if (!res.ok) {
        setError(res.error ?? "Could not create your account.");
        setSubmitting(false);
        return;
      }
      toast.success("Welcome aboard — your account is ready!");
      // New signups are never admin.
      redirectAfterAuth(false);
      return;
    }

    const res = login(email.trim(), password);
    if (!res.ok) {
      setError(res.error ?? "Could not sign you in.");
      setSubmitting(false);
      return;
    }
    toast.success("Welcome back!");
    // Read the freshly-signed-in user straight from the store for the redirect.
    const signedIn = useAuth
      .getState()
      .users.find((u) => u.email === email.trim().toLowerCase());
    redirectAfterAuth(Boolean(signedIn?.isAdmin));
  }

  function handleSocial(name: string) {
    toast(`Demo — social login isn't connected`, {
      description: `${name} sign-in is illustrative only.`,
    });
  }

  if (!hydrated) {
    return (
      <Container className="grid min-h-[60vh] place-items-center">
        <span className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin text-danish-red" />
          Loading…
        </span>
      </Container>
    );
  }

  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      {/* Form side */}
      <div className="flex items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-heading text-xl font-extrabold text-danish-navy"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-danish-red text-white">
                <MapPin className="h-5 w-5" />
              </span>
              VisitDenmark Pro
            </Link>
            <h1 className="mt-6 font-heading text-3xl font-extrabold text-danish-navy">
              {isSignup ? "Create your account" : "Welcome back"}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {isSignup
                ? "Join us and start planning your Danish adventure."
                : "Sign in to manage your bookings, wishlist and rewards."}
            </p>
          </div>

          {/* Demo credentials hint (login only) */}
          {!isSignup && (
            <div className="mb-6 flex items-start gap-3 rounded-2xl border border-border bg-danish-cream p-4 text-sm">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-danish-red" />
              <div className="min-w-0">
                <p className="font-semibold text-danish-navy">
                  Demo accounts
                </p>
                <p className="mt-1 text-muted-foreground">
                  Admin:{" "}
                  <code className="rounded bg-card px-1.5 py-0.5 font-mono text-xs text-danish-navy">
                    admin@visitdenmarkpro.demo
                  </code>{" "}
                  /{" "}
                  <code className="rounded bg-card px-1.5 py-0.5 font-mono text-xs text-danish-navy">
                    demo1234
                  </code>
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {isSignup && (
              <Field
                id="fullName"
                label="Full name"
                icon={User}
                type="text"
                placeholder="Freja Jensen"
                value={fullName}
                onChange={setFullName}
                required
                autoComplete="name"
              />
            )}

            <Field
              id="email"
              label="Email address"
              icon={Mail}
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={setEmail}
              required
              autoComplete="email"
            />

            <Field
              id="password"
              label="Password"
              icon={Lock}
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={setPassword}
              required
              autoComplete={isSignup ? "new-password" : "current-password"}
            />

            {isSignup && (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  id="phone"
                  label="Phone"
                  hint="optional"
                  icon={Phone}
                  type="tel"
                  placeholder="+45 12 34 56 78"
                  value={phone}
                  onChange={setPhone}
                  autoComplete="tel"
                />
                <Field
                  id="nationality"
                  label="Nationality"
                  hint="optional"
                  icon={MapPin}
                  type="text"
                  placeholder="Denmark"
                  value={nationality}
                  onChange={setNationality}
                  autoComplete="country-name"
                />
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm font-medium text-destructive"
              >
                {error}
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Please wait…
                </>
              ) : (
                <>
                  {isSignup ? "Create account" : "Log in"}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            or continue with
            <span className="h-px flex-1 bg-border" />
          </div>

          {/* Social (demo) */}
          <div className="grid gap-3 sm:grid-cols-3">
            {SOCIALS.map((name) => (
              <Button
                key={name}
                type="button"
                variant="outline"
                onClick={() => handleSocial(name)}
              >
                <LogIn className="h-4 w-4" />
                {name}
              </Button>
            ))}
          </div>

          {/* Switch link */}
          <p className="mt-8 text-center text-sm text-muted-foreground">
            {isSignup ? (
              <>
                Already have an account?{" "}
                <Link
                  href={
                    next
                      ? `/login?next=${encodeURIComponent(next)}`
                      : "/login"
                  }
                  className="font-semibold text-danish-red hover:text-danish-red-dark"
                >
                  Log in
                </Link>
              </>
            ) : (
              <>
                New to VisitDenmark Pro?{" "}
                <Link
                  href={
                    next
                      ? `/signup?next=${encodeURIComponent(next)}`
                      : "/signup"
                  }
                  className="font-semibold text-danish-red hover:text-danish-red-dark"
                >
                  Create an account
                </Link>
              </>
            )}
          </p>
        </div>
      </div>

      {/* Image side (hidden on mobile) */}
      <div className="relative hidden lg:block">
        <Image
          src={img(PHOTOS.city[0], 1200)}
          alt="Nyhavn, Copenhagen"
          fill
          sizes="50vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-danish-navy/70" />
        <div className="absolute inset-0 flex flex-col justify-end p-12">
          <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
            <MapPin className="h-3.5 w-3.5" />
            Discover Denmark
          </span>
          <h2 className="max-w-md font-heading text-3xl font-extrabold leading-tight text-white">
            {isSignup
              ? "Your next Scandinavian story starts here."
              : "Welcome back to the land of hygge."}
          </h2>
          <p className="mt-3 max-w-sm text-sm text-white/80">
            Curated tours, handpicked hotels and unforgettable coastal escapes —
            all in one place.
          </p>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- Field --------------------------------- */

function Field({
  id,
  label,
  hint,
  icon: Icon,
  type,
  placeholder,
  value,
  onChange,
  required,
  autoComplete,
}: {
  id: string;
  label: string;
  hint?: string;
  icon: React.ComponentType<{ className?: string }>;
  type: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="flex items-center justify-between">
        <span>{label}</span>
        {hint && (
          <span className="text-xs font-normal text-muted-foreground">
            {hint}
          </span>
        )}
      </Label>
      <div className="relative">
        <Icon
          className={cn(
            "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          )}
        />
        <Input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          autoComplete={autoComplete}
          className="h-11 pl-10"
        />
      </div>
    </div>
  );
}
