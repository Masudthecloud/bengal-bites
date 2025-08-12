"use client";
import Link from "next/link";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
export default function NavBar() {
  const [auth, setAuth] = useState(false);
  const router = useRouter();
  useEffect(() => {
    setAuth(localStorage.getItem("auth") === "true");
    window.addEventListener("storage", () => {
      setAuth(localStorage.getItem("auth") === "true");
    });
    return () => {
      window.removeEventListener("storage", () => {});
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("auth");
    setAuth(false);
    router.push("/login");
  };

  return (
    <header className="w-full bg-[#f3f5f1] shadow-md fixed top-0 left-0 z-50">
      <div className="flex items-center justify-between px-8 py-3 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-3 group cursor-pointer">
          <img src="/logo.png" alt="Bengal Bites Logo" className="w-10 h-10 rounded-full shadow-lg group-hover:scale-105 transition" />
          <span className="text-[#00704A] font-bold text-xl tracking-wide group-hover:underline">Bengal Bites</span>
        </Link>
        <nav className="flex gap-4 items-center">
          <Link href="/orders" className="bg-[#00704A] hover:bg-[#005c3c] text-white px-5 py-2 rounded-full font-semibold shadow-md transition text-base">Orders</Link>
          <Link href="/items" className="bg-[#d4e9e2] hover:bg-[#b2d8c7] text-[#00704A] px-5 py-2 rounded-full font-semibold shadow-md transition text-base">Menu Items</Link>
          <Link href="/expenses" className="bg-[#f2f0ec] hover:bg-[#e3e1db] text-[#00704A] px-5 py-2 rounded-full font-semibold shadow-md transition text-base">Expenses</Link>
          <Link href="/reports" className="bg-[#f9c869] hover:bg-[#f7b500] text-[#7c4a00] px-5 py-2 rounded-full font-semibold shadow-md transition text-base">Reports</Link>
          {auth ? (
            <>
              <Link href="/change-password" className="ml-4 bg-[#f2f0ec] hover:bg-[#e3e1db] text-[#00704A] px-5 py-2 rounded-full font-semibold shadow-md transition text-base">Change Password</Link>
              <button onClick={handleLogout} className="ml-4 bg-[#e53935] hover:bg-[#b71c1c] text-white px-5 py-2 rounded-full font-semibold shadow-md transition text-base">Logout</button>
            </>
          ) : (
            <>
              <Link href="/login" className="ml-4 bg-[#00704A] hover:bg-[#005c3c] text-white px-5 py-2 rounded-full font-semibold shadow-md transition text-base">Login</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
