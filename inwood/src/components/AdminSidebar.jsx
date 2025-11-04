"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Package, ShoppingCart, Users, Settings, Layers, ArrowBigRightDash } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const links = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { name: "Users", href: "/admin/users", icon: Users },
  { name: "Categories", href: "/admin/categories", icon: Layers },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminSidebar({ isOpen }) {
  const pathname = usePathname();
  const [auth, setAuth] = useAuth()
  const router = useRouter()
 const handleLogout = () => {
    localStorage.removeItem("user");
    setAuth({ user: null });
    setTimeout(() => {
    router.push("/");
  }, 100);
  };
  return (
    <aside
      className={`${
        isOpen ? "w-64" : "w-20"
      } bg-white border-r shadow-sm transition-all duration-300 flex flex-col`}
    >
      <Link href={'/'} className="p-4 font-bold text-xl border-b text">Admin</Link>
      <nav className="flex-1 p-4 space-y-2">
        {links.map(({ name, href, icon: Icon }) => (
          <Link
            key={name}
            href={href}
            className={`flex text items-center gap-3 p-3 rounded-lg hover:bg-gray-100 ${
              pathname === href ? "bg-gray-200 font-semibold" : ""
            }`}
          >
            <Icon className="w-5 h-5" />
            {isOpen && <span>{name}</span>}
          </Link>

        ))}
        <button className="flex text items-center gap-3 p-3 rounded-lg w-full hover:bg-gray-100" onClick={() => handleLogout()}><ArrowBigRightDash className="w-5 h-5" /> {isOpen && <span>Logout</span>}</button>
      </nav>
    </aside>
  );
}
