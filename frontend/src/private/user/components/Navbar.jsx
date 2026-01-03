import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar({
  activeLink,
  search,
  onSearchChange,
  onToggleSidebar,
}) {
  const [profileOpen, setProfileOpen] = useState(false);
  const profileMenuRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const navLinks = [
    { label: "Home", path: "/landing" },
    { label: "About Us", path: "/landing/about" },
    { label: "Help", path: "/landing/help" },
  ];

  const profileMenuItems = [
    { label: "View Profile", path: "/landing/profile" },
    { label: "Booked Venue", path: "/landing/booked-venues" },
    { label: "Booked Caterers", path: "/landing/booked-caterers" },
    { label: "Booked Decorators", path: "/landing/booked-decorators" },
    { label: "Booked Cars", path: "/landing/booked-cars" },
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
            className={`text-white text-sm font-medium tracking-wide transition-colors hover:text-yellow-300 ${
              activeLink === link.label ? "border-b-2 border-white pb-0.5 font-bold" : ""
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className="flex items-center bg-white rounded-full px-4 py-2 gap-2 w-56">
        <input
          value={search}
          onChange={onSearchChange}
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

      <div className="relative ml-5" ref={profileMenuRef}>
        <button
          type="button"
          onClick={() => setProfileOpen((prev) => !prev)}
          className="w-10 h-10 rounded-full border-2 border-white/60 flex items-center justify-center text-white hover:border-white transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </button>

        {profileOpen && (
          <div className="absolute right-0 top-full mt-3 w-56 rounded-xl border border-gray-200 bg-white shadow-2xl overflow-hidden z-50">
            <div className="absolute -top-2 right-4 w-4 h-4 rotate-45 bg-white border-l border-t border-gray-300" />
            <div className="relative z-10">
              {profileMenuItems.map((item, index) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => setProfileOpen(false)}
                  className={`block w-full text-left px-5 py-3 text-xl leading-none font-normal text-gray-900 bg-white hover:bg-gray-50 transition-colors ${
                    index !== profileMenuItems.length - 1 ? "border-b border-gray-100" : ""
                  }`}
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
