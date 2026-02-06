import "./globals.css";
import type { Metadata } from "next";
import GlobalNav from "@/components/nav/GlobalNav";
import FooterGate from "@/components/layout/FooterGate";

export const metadata: Metadata = {
  title: {
    default: "Invariant",
    template: "%s · Invariant",
  },
  description:
    "Invariant is a studio delivering scoped execution: templates, SOP packs, and workflow patterns with clear boundaries. Human-owned judgment.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-dh-carbon text-dh-text antialiased">
        <GlobalNav />
        {children}
        <FooterGate />
      </body>
    </html>
  );
}
