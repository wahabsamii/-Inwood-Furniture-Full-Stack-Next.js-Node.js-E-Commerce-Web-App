"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoMdSearch } from "react-icons/io";
import { FaShoppingCart } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa6";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import Drawer from "./Drawer";
import Popup from "./Popup";
import { useAuth } from "@/context/AuthContext";
import { FaBars } from "react-icons/fa";

export default function Header() {
  const pathname = usePathname();
  const {cart, removeFromCart} = useCart()
  const [open, setOpen] = useState(false);
  const [isOpenpopup, setIsOpenpopup] = useState(false);
  const [auth] = useAuth();
  const [showmob, setShowMob] = useState(false);
  
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Categories", path: "/categories" },
    { name: "About", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <>
    <header className="flex justify-between items-center border-b border-gray-200 bg-white px-4  md:px-14 py-4 shadow-sm">
      {/* LOGO */}
      <Link href="/">
        <div className="flex items-center gap-2">
          <Image
            src="/logo.png"
            width={90}
            height={40}
            alt="INWOOD Logo"
            className="object-contain"
          />
        </div>
      </Link>

      {/* NAV LINKS */}
      <nav className="hidden md:block">
        <ul className="flex gap-8 text-gray-700 text-[15px] font-[500]">
          {navLinks.map((link) => (
            <li key={link.name} className="relative group">
              <Link
                href={link.path}
                className={`${
                  pathname === link.path
                    ? "text-[#144f44] font-semibold"
                    : "hover:text-[#144f44]"
                } transition-colors`}
              >
                {link.name}
              </Link>

              {/* underline effect for active */}
              {pathname === link.path && (
                <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-[#144f44]"></span>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* mobile */}
      {
        showmob && (
          <nav className="absolute bg-white w-[90%] top-16 p-4 rounded-md shadow-md
      transition-all duration-300 ease-in-out
      animate-slideDown">
        <ul className="text space-y-4">
          {
            navLinks.map((link, index) => (
              <li key={link.name} className="relative group">
                <Link className={`${pathname === link.path ? 'text-green-800' : ''}`} href={link.path}> {link.name} </Link>
              </li>
            ))
          }
        </ul>
      </nav>
        )
      }
      

      {/* RIGHT ICONS */}
      <div className="flex items-center gap-6 text-[#144f44] text-lg border-l border-gray-200 pl-6">
        <FaBars onClick={() => setShowMob(!showmob)} className="block md:hidden cursor-pointer hover:opacity-80 transition" />
        <div className="relative group" onClick={() => setOpen(true)}>
            <FaShoppingCart className="cursor-pointer hover:opacity-80 transition" />
            <span className="bg-red-400 absolute -top-2 -right-2 w-[15px] text text-white h-[15px] rounded-full text-[12px] flex items-center justify-center">{cart.length}</span>
        </div>
        {
          auth.user ? (<Link href={auth.user.role === 'admin' ? '/admin/' : '/user/'}><FaRegUser className="cursor-pointer hover:opacity-80 transition" /></Link>) : (<button className="cursor-pointer bg-green-800 text text-white px-6 py-2 rounded-full" onClick={() => setIsOpenpopup(true)}>Login</button>)
        }
        
        
      </div>
    </header>
      <Drawer open={open} setOpen={setOpen}/>
      <Popup isOpenpopup={isOpenpopup} setIsOpenpopup={setIsOpenpopup}/>
      </>
  );
}
