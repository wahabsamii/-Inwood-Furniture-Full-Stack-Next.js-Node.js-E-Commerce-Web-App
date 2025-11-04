"use client";
import { Menu } from "lucide-react";

export default function AdminNavbar({ toggleSidebar }) {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white border-b shadow-sm">
      <button
        onClick={toggleSidebar}
        className="p-2 rounded-md hover:bg-gray-100"
      >
        <Menu className="w-6 h-6" />
      </button>
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text">Admin</span>
        
      </div>
    </header>
  );
}
