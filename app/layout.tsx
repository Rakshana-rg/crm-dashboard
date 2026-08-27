import type { Metadata } from "next";
import "./globals.css";
import { QueryProvider } from "@/components/query-provider";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "CRM Dashboard",
  description: "Customer relationship and pipeline management",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body
        className="min-h-full flex flex-col"
        style={{ fontFamily: "'Segoe UI', system-ui, -apple-system, Roboto, sans-serif" }}
      >
        <QueryProvider>
          {children}
          <Toaster theme="light" position="top-right" richColors />
        </QueryProvider>
      </body>
    </html>
  );
}
