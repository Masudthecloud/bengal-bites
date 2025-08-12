"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function ForgotPasswordPage() {
  const [showReset, setShowReset] = useState(false);
  const router = useRouter();

  const handleReset = () => {
    localStorage.setItem("password", "admin");
    toast.success("Password reset to default: admin");
    setShowReset(false);
    router.push("/login");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f3f5f1]">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-sm border border-[#d4e9e2] text-center">
        <h2 className="text-2xl font-bold mb-6 text-[#00704A]">Forgot Password</h2>
        <p className="mb-6 text-[#1e3932]">If you forgot your password, you can reset it to the default value.</p>
        {showReset ? (
          <button
            onClick={handleReset}
            className="bg-[#00704A] hover:bg-[#005c3c] text-white px-6 py-3 rounded-full font-semibold shadow-md transition w-full mb-4"
          >
            Confirm Reset
          </button>
        ) : (
          <button
            onClick={() => setShowReset(true)}
            className="bg-[#f9c869] hover:bg-[#f7b500] text-[#7c4a00] px-6 py-3 rounded-full font-semibold shadow-md transition w-full mb-4"
          >
            Reset Password
          </button>
        )}
        <p className="text-sm text-gray-500">Default password is <span className="font-mono">admin</span></p>
      </div>
    </div>
  );
}
