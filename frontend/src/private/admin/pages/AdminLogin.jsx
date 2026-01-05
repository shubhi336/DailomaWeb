import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      toast.error("Please enter username and password.");
      return;
    }
    setLoading(true);
    try {
      const res = await api.post("/auth/admin-login", form);
      login(res.data.token, res.data.user);
      toast.success("Admin login successful!");
      navigate("/admin/dashboard");
    } catch (err) {
      const msg = err.response?.data?.message || "Invalid admin credentials.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center"
      style={{
        backgroundImage: "url('/uploads/login.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');
        @keyframes slideUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        .card-animate { animation: slideUp 0.5s ease both; }
      `}</style>

      <div className="absolute inset-0 bg-[#0d1b3e]/80 z-0" />

      <div className="relative z-10 flex items-center gap-3 mb-8">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl"
          style={{ background: "radial-gradient(circle at 40% 40%, #d4af37, #8b6914)" }}
        >
          ✦
        </div>
        <span className="text-white font-bold tracking-[3px] text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>
          DAILOMA
        </span>
      </div>

      <form
        onSubmit={handleLogin}
        className="relative z-10 w-full max-w-md rounded-3xl p-10 shadow-2xl card-animate"
        style={{ background: "#c0392b" }}
      >
        <h1
          className="text-center text-[#0d1b3e] text-3xl font-black uppercase leading-tight mb-8 tracking-wide"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Admin Login
        </h1>

        <div className="mb-5">
          <label className="block text-[#0d1b3e] font-medium text-sm mb-2">Username :</label>
          <input
            name="username"
            value={form.username}
            onChange={handle}
            placeholder="admin"
            className="w-full px-5 py-3 rounded-full bg-white/95 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-[#0d1b3e]/30 placeholder-gray-400"
          />
        </div>

        <div className="mb-6">
          <label className="block text-[#0d1b3e] font-medium text-sm mb-2">Password :</label>
          <div className="relative">
            <input
              name="password"
              type={showPass ? "text" : "password"}
              value={form.password}
              onChange={handle}
              placeholder="••••••••"
              className="w-full px-5 py-3 pr-12 rounded-full bg-white/95 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-[#0d1b3e]/30 placeholder-gray-400"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors"
            >
              {showPass ? "🙈" : "👁"}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-white text-[#0d1b3e] font-black text-lg py-3 rounded-full hover:bg-gray-100 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {loading ? "Logging in..." : "LOGIN →"}
        </button>
      </form>
    </div>
  );
}
