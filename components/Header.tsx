"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react"; // icons

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-neutral-100 p-4 shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl text-green-600 font-extrabold">CoinPilot</div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-x-6 text-neutral-600">
          <Link href="/" className="hover:underline hover:text-green-400">
            Dashboard
          </Link>
          <Link href="/categories" className="hover:underline hover:text-green-400">
            Categories
          </Link>
          <Link href="/settings" className="hover:underline hover:text-green-400">
            Settings
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-neutral-700"
          onClick={() => setIsOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <div className="text-xl font-bold text-green-600">CoinPilot</div>
          <button onClick={() => setIsOpen(false)}>
            <X size={28} />
          </button>
        </div>

        {/* Sidebar Links */}
        <nav className="flex flex-col gap-4 p-6 text-neutral-700">
          <Link
            href="/"
            className="hover:underline hover:text-green-400"
            onClick={() => setIsOpen(false)}
          >
            Dashboard
          </Link>
          <Link
            href="/categories"
            className="hover:underline hover:text-green-400"
            onClick={() => setIsOpen(false)}
          >
            Categories
          </Link>
          <Link
            href="/settings"
            className="hover:underline hover:text-green-400"
            onClick={() => setIsOpen(false)}
          >
            Settings
          </Link>
        </nav>
      </div>

      {/* Overlay (when sidebar open) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </header>
  );
};

export default Header;



