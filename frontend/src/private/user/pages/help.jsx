import { useState } from "react";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";

export default function HelpPage() {
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [form, setForm] = useState({ email: "", message: "" });
  const [sending, setSending] = useState(false);
  const { user } = useAuth();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const menuItems = [
    { label: "Caterers", path: "/landing/Caterers" },
    { label: "Venues", path: "/landing/Venues" },
    { label: "Decorators", path: "/landing/Decorators" },
    { label: "Car Renters", path: "/landing/car" },
  ];

  const handleSend = async () => {
    if (!form.email || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSending(true);
    try {
      await api.post("/help", { email: form.email, message: form.message });
      toast.success("Help request sent! We'll get back to you shortly. ✅");
      setForm({ email: "", message: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col" style={{ background: "#0d1b3e", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');
        @keyframes slideUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        .card-animate { animation: slideUp 0.5s ease both; }
      `}</style>

      <Navbar activeLink="Help" search={search} onSearchChange={(e) => setSearch(e.target.value)} onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} menuItems={menuItems} />

      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-xl rounded-3xl p-10 shadow-2xl card-animate" style={{ background: "#c0392b" }}>
          <h1 className="text-white text-center text-3xl font-bold mb-8 tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>
            Text Here For Help
          </h1>

          <div className="mb-6">
            <label className="block text-[#0d1b3e] font-medium text-sm mb-2">Email Address :</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handle}
              placeholder={user?.email || "maya123@gmail.com"}
              className="w-full px-5 py-3 rounded-full bg-white/95 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-[#0d1b3e]/30 placeholder-gray-400"
            />
          </div>

          <div className="mb-8">
            <label className="block text-[#0d1b3e] font-medium text-sm mb-2">Help that you need:</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handle}
              placeholder="Write your message here..."
              rows={5}
              className="w-full px-5 py-4 rounded-2xl bg-white/95 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-[#0d1b3e]/30 placeholder-gray-400 resize-none"
            />
          </div>

          <div className="flex justify-center">
            <button
              onClick={handleSend}
              disabled={sending}
              className="bg-white text-[#0d1b3e] font-black tracking-widest text-base px-16 py-3 rounded-full hover:bg-gray-100 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {sending ? "SENDING..." : "SEND"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}