"use client";

import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth-client";

export const SignOutButton = () => {
  const router = useRouter();

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/login");
  };

  return (
    <button
      type="button"
      onClick={handleSignOut}
      className="bg-red-500 text-white rounded px-4 py-2 hover:bg-red-600 transition"
    >
      Sign Out
    </button>
  );
};