import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export default function AdminNavbar({ onToggleSidebar }) {
  const navLinks = [
    { label: "Home", path: "/admin/dashboard" },
    { label: "Help", path: "/admin/help-requests" },
  ];

  return (
    <nav
      className="relative z-20 flex items-center justify-between px-6 h-22"
      style={{ background: "#c0392b" }}
    >
      <button
        type="button"
        onClick={onToggleSidebar}
        className="flex flex-col gap-1.25 p-2 cursor-pointer"
      >
        <span className="block w-6 h-0.5 bg-white rounded" />
        <span className="block w-6 h-0.5 bg-white rounded" />
        <span className="block w-6 h-0.5 bg-white rounded" />
      </button>

      <div className="flex items-center gap-3 ml-4 mr-auto">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-base"
          style={{ background: "radial-gradient(circle at 40% 40%, #d4af37, #8b6914)" }}
        >
          ✦
        </div>
        <span
          className="text-white font-bold tracking-[3px] text-xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          DAILOMA
        </span>
      </div>

      <div className="flex items-center gap-10 mx-8">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            to={link.path}
            className="text-white text-sm font-medium tracking-wide transition-colors hover:text-yellow-300"
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className="flex items-center bg-white rounded-full px-4 py-2 gap-2 w-56">
        <input
          placeholder="Search..."
          className="flex-1 outline-none text-sm text-gray-600 bg-transparent placeholder-gray-400"
        />
        <button type="button" className="text-gray-500 hover:text-red-600 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
