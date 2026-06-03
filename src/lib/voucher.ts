import jsPDF from "jspdf";
import type { Booking } from "@/store/types";
import { formatDate } from "@/lib/format";

/** Generate and download a simple booking voucher PDF (client-side, demo). */
export function downloadVoucher(b: Booking): void {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = 210;
  const left = 16;

  // Header
  doc.setFillColor(198, 12, 30);
  doc.rect(0, 0, W, 30, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("VisitDenmark Pro", left, 14);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text("Booking Voucher", left, 22);
  doc.setFontSize(9);
  doc.text("DEMO — not a real booking", W - left, 22, { align: "right" });

  // Reference box
  let y = 44;
  doc.setTextColor(20, 33, 61);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text(b.title, left, y);
  y += 8;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(80, 80, 80);
  doc.text(`Booking reference: ${b.ref}`, left, y);
  doc.text(`Status: ${b.status.toUpperCase()}`, W - left, y, {
    align: "right",
  });

  // Divider
  y += 6;
  doc.setDrawColor(220, 220, 220);
  doc.line(left, y, W - left, y);
  y += 10;

  const row = (label: string, value: string) => {
    doc.setTextColor(120, 120, 120);
    doc.setFont("helvetica", "normal");
    doc.text(label, left, y);
    doc.setTextColor(20, 33, 61);
    doc.setFont("helvetica", "bold");
    doc.text(value, left + 55, y);
    y += 8;
  };

  doc.setFontSize(11);
  row("Type", b.type[0].toUpperCase() + b.type.slice(1));
  if (b.startDate)
    row(
      "Dates",
      b.endDate
        ? `${formatDate(b.startDate)} – ${formatDate(b.endDate)}`
        : formatDate(b.startDate)
    );
  row(
    "Travelers",
    `${b.travelers.adults} adult(s)${b.travelers.children ? `, ${b.travelers.children} child(ren)` : ""}`
  );
  row("Lead traveler", b.travelerDetails.fullName);
  row("Email", b.travelerDetails.email);
  if (b.guide) row("Guide", b.guide);
  row("Payment method", b.paymentMethod);

  // Price breakdown
  y += 4;
  doc.line(left, y, W - left, y);
  y += 10;
  doc.setFont("helvetica", "bold");
  doc.setTextColor(20, 33, 61);
  doc.text("Price breakdown", left, y);
  y += 8;
  const money = (n: number) => `${n.toLocaleString("da-DK")} DKK`;
  row("Base", money(b.basePriceDkk));
  if (b.addonsTotalDkk > 0) row("Add-ons", money(b.addonsTotalDkk));
  row("VAT (25%)", money(b.vatDkk));
  doc.setFontSize(13);
  row("Total", money(b.totalDkk));
  if (b.deposit && b.depositDueDkk) {
    doc.setFontSize(11);
    row("Paid now (deposit)", money(b.totalDkk - b.depositDueDkk));
    row("Due later", money(b.depositDueDkk));
  }

  // Footer
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(150, 150, 150);
  doc.text(
    "This is a demonstration voucher generated in your browser. No payment was taken.",
    left,
    285
  );
  doc.text("hello@visitdenmarkpro.demo", W - left, 285, { align: "right" });

  doc.save(`voucher-${b.ref}.pdf`);
}
