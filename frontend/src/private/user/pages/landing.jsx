import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function LandingPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");

  const menuItems = [
    { label: "Caterers", path: "/landing/Caterers" },
    { label: "Venues", path: "/landing/Venues" },
    { label: "Decorators", path: "/landing/Decorators" },
    { label: "Car Renters", path: "/landing/car" },
  ];

  return (
    <div
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Great+Vibes&family=DM+Sans:wght@300;400;500&display=swap');
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes slideInLeft { from { opacity:0; transform:translateX(-40px); } to { opacity:1; transform:translateX(0); } }
        @keyframes slideInUp { from { opacity:0; transform:translateY(40px); } to { opacity:1; transform:translateY(0); } }
        .hero-animate { animation: fadeIn 1s ease both; }
        .sidebar-animate { animation: slideInLeft 0.35s ease both; }
        .text-animate { animation: slideInUp 0.8s ease 0.3s both; }
      `}</style>

      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/uploads/landing.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-black/55 z-0" />

      <Navbar
        activeLink="Home"
        search={search}
        onSearchChange={(e) => setSearch(e.target.value)}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        menuItems={menuItems}
      />

      <div className="relative z-10 flex-1 flex items-center justify-center hero-animate">
        <div className="text-center text-animate px-6">
          <h1
            className="text-white leading-none"
            style={{ fontFamily: "'Great Vibes', cursive", fontSize: "clamp(56px, 8vw, 110px)" }}
          >
            Your All In One
          </h1>
          <h2
            className="text-white font-black uppercase tracking-widest mt-2"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px, 5vw, 68px)",
              letterSpacing: "0.15em",
            }}
          >
            Event Solution
          </h2>
        </div>
      </div>
    </div>
  );
}