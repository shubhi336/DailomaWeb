import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../components/Navbar";
import AdminSidebar from "../components/Sidebar";

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/admin");
  };

  return (
    <div
      className="relative min-h-screen flex flex-col"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;700&display=swap');
      `}</style>

      {/* Background image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/uploads/admin.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-black/40 z-0" />

      <AdminNavbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-8">
        {/* Welcome banner */}
        <div
          className="px-12 py-6 rounded-xl mb-8"
          style={{ background: "#c0392b" }}
        >
          <h1
            className="text-white text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Welcome, Admin!
          </h1>
        </div>
      </main>

      {/* Logout button */}
      <div className="absolute bottom-8 right-8 z-10">
        <button
          onClick={handleLogout}
          className="bg-white text-black font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-all active:scale-95"
        >
          Log out -&gt;
        </button>
      </div>
    </div>
  );
}
