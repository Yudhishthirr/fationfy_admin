
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { logoutAdmin } from "../services/auth.service";

export function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);

    try {
      await logoutAdmin();
      router.replace("/login");
      router.refresh();
    } catch {
      setLoading(false);
      alert("Unable to logout. Please try again.");
    }
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className="text-sm text-red-500 hover:text-red-600 disabled:opacity-50"
    >
      {loading ? "Logging out..." : "Logout"}
    </button>
  );
}
