"use client";

import WebHeader from "@/app/(web)/components/WebHeader";
import Footer from "@/components/Footer";

export default function WebLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative antialiased font-sans flex flex-col min-h-screen">
      <WebHeader />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
