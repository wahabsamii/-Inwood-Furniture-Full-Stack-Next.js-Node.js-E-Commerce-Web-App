// components/UserHeader.jsx
"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function UserHeader({mobile, setMobile}) {
  const [ auth, setAuth ] = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("user");
    setAuth({ user: null });
    setTimeout(() => {
    router.push("/");
  }, 100);
  };

  return (
    <header className={`${mobile ? 'left-40' : 'left-16'} bg-white shadow-sm flex justify-between items-center px-6 py-3 fixed  md:left-64 right-0 top-0 z-10`}>
      <h1 className="text-lg font-semibold text">Welcome, {auth?.user?.name || "User"} 👋</h1>
      <button
        onClick={handleLogout}
        className="bg-gray-900 hidden md:block text-white px-4 py-1 rounded-md hover:bg-gray-800 text"
      >
        Logout
      </button>
    </header>
  );
}
