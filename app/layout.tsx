import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Medical Scrubs South Africa | ln Scrubs & Uniforms",
  description:
    "Shop premium medical scrubs and healthcare uniforms in South Africa. Designed for comfort, durability, and nationwide delivery.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
