import type { Metadata } from "next";
import { ComingSoon } from "@/components/common/coming-soon";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <ComingSoon
      title="Travel Blog"
      description="Guides, stories and tips for exploring Denmark. The full blog index and articles arrive with the content build."
      phase="a later phase"
    />
  );
}
