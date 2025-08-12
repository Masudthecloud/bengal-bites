"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simple hardcoded check
    if (username === "admin" && password === "admin") {
      localStorage.setItem("auth", "true");
      toast.success("Login successful!");
      router.push("/");
    } else {
      toast.error("Invalid credentials");
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f3f5f1]">
      <form onSubmit={handleLogin} className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-sm border border-[#d4e9e2]">
        <h2 className="text-2xl font-bold mb-6 text-[#00704A] text-center">Login</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium text-[#1e3932] mb-1">Username</label>
          <input
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            className="border border-[#d4e9e2] p-3 rounded-full w-full focus:ring focus:ring-[#00704A] bg-white text-[#00704A] font-semibold placeholder:text-[#6c757d]"
            placeholder="Username"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-sm font-medium text-[#1e3932] mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="border border-[#d4e9e2] p-3 rounded-full w-full focus:ring focus:ring-[#00704A] bg-white text-[#00704A] font-semibold placeholder:text-[#6c757d]"
            placeholder="Password"
            required
          />
        </div>
        <button
          type="submit"
          className={`bg-[#00704A] hover:bg-[#005c3c] text-white px-6 py-3 rounded-full font-semibold shadow-md transition w-full ${loading ? 'opacity-60 cursor-not-allowed' : ''}`}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
