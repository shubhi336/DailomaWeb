import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function AboutUsPage() {
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const contacts = [
    { icon: "📞", label: "Phone", value: "+123-456-7890" },
    { icon: "✉️", label: "E-Mail", value: "dailoma@gmail.com" },
    { icon: "🌐", label: "Website", value: "www.dailoma.com" },
    { icon: "🏠", label: "Address", value: "123 Anywhere St., Any City" },
  ];

  const stats = [
    { value: "50+ Caterers" },
    { value: "60+ Vendors" },
    { value: "100+ Venues" },
    { value: "And More..." },
  ];

  const menuItems = [
    { label: "Caterers", path: "/landing/Caterers" },
    { label: "Venues", path: "/landing/Venues" },
    { label: "Decorators", path: "/landing/Decorators" },
    { label: "Car Renters", path: "/landing/car" },
  ];

  const circleImages = [
    {
      src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80",
      size: "w-60 h-60",
      pos: "top-0 left-0",
    },
    {
      src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80",
      size: "w-44 h-44",
      pos: "top-20 right-0",
    },
    {
      src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80",
      size: "w-40 h-40",
      pos: "bottom-0 right-16",
    },
  ];

  return (
    <div
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes slideInLeft { from{opacity:0;transform:translateX(-40px)} to{opacity:1;transform:translateX(0)} }
        @keyframes slideInUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        .fade-in { animation: fadeIn 0.8s ease both; }
        .slide-left { animation: slideInLeft 0.35s ease both; }
        .sidebar-animate { animation: slideInLeft 0.35s ease both; }
        .slide-up { animation: slideInUp 0.7s ease 0.2s both; }
        .circle-img { border-radius: 50%; object-fit: cover; width:100%; height:100%; border: 4px solid rgba(255,255,255,0.15); }
      `}</style>

      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1478146059778-26028b07395a?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-black/60 z-0" />

      <Navbar
        activeLink="About Us"
        search={search}
        onSearchChange={(e) => setSearch(e.target.value)}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        menuItems={menuItems}
      />

      {/* ── MAIN CONTENT ── */}
      <div className="relative z-10 flex-1 flex flex-col lg:flex-row items-start lg:items-center gap-10 px-10 lg:px-16 py-12 slide-up">
        <div className="lg:w-[55%]">
          <h1 className="text-white font-black uppercase text-6xl mb-6 tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}>About Us</h1>

          <p className="text-white font-semibold text-base leading-relaxed mb-10" style={{ maxWidth: 560 }}>
            We are a Nepal-focused event management platform designed to make planning your special moments
            simple, seamless, and stress-free. From caterers and venues to flower vendors, car rentals,
            bakeries, and koseli services, we bring everything you need into one convenient web app.
            Our goal is to connect you with trusted local vendors and help you plan unforgettable events —
            all in one place, with just a few clicks.
          </p>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-x-14 gap-y-4">
            {stats.map(({ value }) => (
              <p key={value} className="text-white font-black text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                {value}
              </p>
            ))}
          </div>
        </div>

        <div className="lg:w-[45%] w-full flex justify-end">
          <div className="relative w-full max-w-lg h-112">
            {circleImages.map((img, i) => (
              <div
                key={img.src}
                className={`absolute ${img.pos} ${img.size} fade-in `}
                style={{ animationDelay: `${0.2 + i * 0.15}s` }}
              >
                <img src={img.src} alt="" className="circle-img" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CONTACT BAR ── */}
      <div className="relative z-10 flex flex-wrap gap-8 px-12 py-4 bg-black/20">
        {contacts.map(({ icon, label, value }) => (
          <div key={label} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm">{icon}</div>
            <div>
              <p className="text-white text-xs font-semibold">{label}</p>
              <p className="text-white/60 text-xs">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}