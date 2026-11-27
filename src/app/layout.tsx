import type { Metadata } from "next";
import { AppShell } from "@/components/layout/AppShell";
import { AppProviders } from "@/providers/AppProviders";
import { bodyFont, displayFont } from "@/theme";
/* SCSS first (tokens + type defaults); Tailwind after so utilities can override */
import "@/styles/globals.scss";
import "@/styles/tailwind.css";

export const metadata: Metadata = {
  title: "StaffDesk",
  description: "Operations dashboard for staff, shifts, and offices",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <AppProviders>
          <AppShell>{children}</AppShell>
        </AppProviders>
      </body>
    </html>
  );
}
