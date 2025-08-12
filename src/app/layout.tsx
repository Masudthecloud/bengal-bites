"use client";
import "./globals.css";
import { ReactNode, useEffect } from "react";
import ToastProvider from "../components/ToastProvider";
import NavBar from "../components/NavBar";
import { usePathname, useRouter } from "next/navigation";

export default function RootLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    if (pathname !== "/login" && localStorage.getItem("auth") !== "true") {
      router.push("/login");
    }
  }, [pathname, router]);
  return (
    <html lang="en">
      <body className="bg-[#f3f5f1] min-h-screen">
        <ToastProvider />
        <NavBar />
        <main
          className="container mx-auto px-4 py-6 transition-all duration-300"
          style={{ paddingTop: '4.5rem' }}
        >
          {children}
        </main>
      </body>
    </html>
  );
}
