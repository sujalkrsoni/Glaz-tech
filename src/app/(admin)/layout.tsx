import "../globals.css";
import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import Sidebar from "@/components/common/Sidebar";
import AuthGuard from "@/components/AuthGuard";


export const metadata: Metadata = {
  title: "Glaztech Admin Portal · Aluminium & Glass LLC",
  description:
    "Glaztech administrative console for managing custom aluminium systems, architectural glass, projects, and products from one secure platform.",
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthGuard>
      <div className="flex">
        <Sidebar />
        <div className="flex-1 w-[82%]">
          <Navbar />
          <main>{children}</main>
        </div>
      </div>
    </AuthGuard>
  );
}
