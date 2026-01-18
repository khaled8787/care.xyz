"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HeartHandshake, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Sync login status on route change
  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    setIsLoggedIn(!!currentUser);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setIsLoggedIn(false);
    router.push("/login");
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50"
    >
      {/* Glass Background */}
      <div className="backdrop-blur-xl bg-black/40 border-b border-white/10 shadow-[0_0_40px_rgba(0,255,255,0.1)]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 6 }}
              className="p-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg"
            >
              <HeartHandshake className="text-white" size={22} />
            </motion.div>
            <span className="text-xl font-bold text-white tracking-wide">
              Care<span className="text-cyan-400">.xyz</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {["Home", "Service", "My Bookings"].map((item, i) => (
              <Link
                key={i}
                href={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-")}`}
                className="group relative text-white/80 hover:text-white transition"
              >
                <span className="relative z-10">{item}</span>
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-cyan-400 transition-all group-hover:w-full"></span>
              </Link>
            ))}

            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-red-500 to-pink-600 text-white font-medium shadow-lg hover:scale-105 transition"
              >
                Logout
              </button>
            ) : (
              <Link
                href="/login"
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-lg hover:scale-105 transition"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="md:hidden bg-black/90 backdrop-blur-xl border-t border-white/10"
        >
          <div className="flex flex-col gap-4 px-6 py-6">
            <Link href="/" onClick={() => setOpen(false)} className="text-white">Home</Link>
            <Link href="/service" onClick={() => setOpen(false)} className="text-white">Services</Link>
            <Link href="/my-bookings" onClick={() => setOpen(false)} className="text-white">My Bookings</Link>

            {isLoggedIn ? (
              <button
                onClick={() => { handleLogout(); setOpen(false); }}
                className="mt-2 px-4 py-2 rounded-lg bg-red-500 text-white text-center hover:scale-105 transition"
              >
                Logout
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="mt-2 px-4 py-2 rounded-lg bg-cyan-500 text-white text-center hover:scale-105 transition"
              >
                Login
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
