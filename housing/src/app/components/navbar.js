"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold">
          🏡 Find Your Home
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          <Link href="/" className="hover:text-gray-200">Home</Link>
          <Link href="/admin" className="hover:text-gray-200">Admin</Link>
          <Link href="/admin/login" className="hover:text-gray-200">Admin Login</Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden focus:outline-none"
        >
          {open ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-blue-700 flex flex-col space-y-2 px-4 py-3">
          <Link href="/" className="hover:text-gray-200" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/admin" className="hover:text-gray-200" onClick={() => setOpen(false)}>Admin</Link>
          <Link href="/admin/login" className="hover:text-gray-200" onClick={() => setOpen(false)}>Admin Login</Link>
        </div>
      )}
    </nav>
  );
}
