"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function ChangePasswordPage() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const storedPassword = localStorage.getItem("password") || "admin";
    if (oldPassword !== storedPassword) {
      toast.error("Old password is incorrect");
      setLoading(false);
      return;
    }
    localStorage.setItem("password", newPassword);
    toast.success("Password changed successfully!");
    setLoading(false);
    router.push("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f3f5f1]">
      <form onSubmit={handleChange} className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-sm border border-[#d4e9e2]">
        <h2 className="text-2xl font-bold mb-6 text-[#00704A] text-center">Change Password</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium text-[#1e3932] mb-1">Old Password</label>
          <input
            type="password"
            value={oldPassword}
            onChange={e => setOldPassword(e.target.value)}
            className="border border-[#d4e9e2] p-3 rounded-full w-full focus:ring focus:ring-[#00704A] bg-white text-[#00704A] font-semibold placeholder:text-[#6c757d]"
            placeholder="Old Password"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-sm font-medium text-[#1e3932] mb-1">New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            className="border border-[#d4e9e2] p-3 rounded-full w-full focus:ring focus:ring-[#00704A] bg-white text-[#00704A] font-semibold placeholder:text-[#6c757d]"
            placeholder="New Password"
            required
          />
        </div>
        <button
          type="submit"
          className={`bg-[#00704A] hover:bg-[#005c3c] text-white px-6 py-3 rounded-full font-semibold shadow-md transition w-full ${loading ? 'opacity-60 cursor-not-allowed' : ''}`}
          disabled={loading}
        >
          {loading ? "Changing..." : "Change Password"}
        </button>
      </form>
    </div>
  );
}
