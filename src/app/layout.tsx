import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Glaz Tech · Complete Business Solutions",
  description:
    "Glaz Tech provides innovative solutions for your business needs. Explore our products, services, and projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className={`relative antialiased font-sans flex flex-col min-h-screen`}>
        <AuthProvider>
          {children}
          <div id="modal-root"></div>
          <ToastContainer
            rtl={false}
            autoClose={2000}
            newestOnTop={true}
            position="top-right"
            hideProgressBar={false}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
