import type { Metadata } from "next";
import { ComingSoon } from "@/components/common/coming-soon";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <ComingSoon
      title="Privacy Policy"
      description="This is a demo. No personal data is collected on a server — any data you enter stays in your browser's localStorage. Full policy text is part of the production build."
    />
  );
}
