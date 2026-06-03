import type { Metadata } from "next";
import { ComingSoon } from "@/components/common/coming-soon";

export const metadata: Metadata = { title: "Cookie Policy" };

export default function CookiesPage() {
  return (
    <ComingSoon
      title="Cookie Policy"
      description="This demo uses only your browser's localStorage to remember preferences and your cookie choice — there is no real tracking. Full cookie policy is part of the production build."
    />
  );
}
