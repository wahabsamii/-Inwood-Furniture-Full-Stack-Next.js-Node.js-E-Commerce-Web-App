// components/UserSidebar.jsx
"use client";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";
import { AiOutlineDashboard } from "react-icons/ai";
import { FaUsers } from "react-icons/fa6";
import { ImProfile } from "react-icons/im";
import { useState } from "react";
import { FaArrowRightToBracket } from "react-icons/fa6";


export default function UserSidebar({mobile, setMobile}) {
  const pathname = usePathname();
  const [auth, setAuth] = useAuth();
  const links = [
    { name: "Dashboard", href: "/user", icon: AiOutlineDashboard },
    { name: "My Orders", href: "/user/orders", icon: FaUsers },
    { name: "Profile", href: "/user/profile", icon: ImProfile },
  ];

  const handleLogout = () => {
    localStorage.removeItem("user");
    setAuth({ user: null });
    setTimeout(() => {
    router.push("/");
  }, 100);
  };

  return (
    <aside className={`${mobile ? 'w-40' : 'w-16 '} md:w-64 bg-gray-900 text-white h-screen p-4 fixed left-0 top-0`}>
      <Link href={'/'}><h2 className="text-sm md:text-lg font-bold mb-6 text">User Panel</h2></Link>
      <button onClick={() => setMobile(!mobile)} className="block md:hidden bg-white p-2 text-[10px] rounded-full text-black text">{mobile ? 'Close' : 'Open'}</button>
      <ul className="space-y-2 mt-4 md:mt-0">
        {links.map((link) => (
          <li key={link.name}>
            <Link
              href={link.href}
              className={`items-center p-2 text rounded flex flex-row gap-2 ${
                pathname === link.href ? "bg-gray-700" : "hover:bg-gray-800"
              }`}
            >
             <link.icon></link.icon> {mobile && link.name}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10 md:mt-[300px] w-full text-left">
        <button onClick={() => handleLogout()} className={` p-2 text rounded bg-gray-700 cursor-pointer w-full flex flex-row gap-3 items-center hover:bg-gray-800"`}>
              <FaArrowRightToBracket></FaArrowRightToBracket> {mobile && 'Logout'}
          </button>
        
      </div>
    </aside>
  );
}
