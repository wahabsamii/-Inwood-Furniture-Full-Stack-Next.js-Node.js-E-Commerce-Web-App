"use client";
import { useState } from "react";
import AdminSidebar from "@/components/AdminSidebar";
import AdminNavbar from "@/components/AdminNavbar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AdminLayout({ children }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <ProtectedRoute role={'admin'}>
    <div className="flex h-screen bg-gray-50 text-gray-800">
      <AdminSidebar isOpen={isOpen} />
      <div className="flex flex-col flex-1">
        <AdminNavbar toggleSidebar={() => setIsOpen(!isOpen)} />
        <main className="p-6 overflow-y-auto flex-1">{children}</main>
      </div>
    </div>
    </ProtectedRoute>
  );
}
