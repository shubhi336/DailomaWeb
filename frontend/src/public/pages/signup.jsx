import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axios";

export default function SignUpPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!form.username || !form.email || !form.password) {
      toast.error("All fields are required.");
      return;
    }
    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    try {
      const res = await api.post("/auth/register", form);
      login(res.data.token, res.data.user);
      toast.success("Account created! Welcome to Dailoma 🎉");
      navigate("/landing");
    } catch (err) {
      const msg = err.response?.data?.message || "Sign up failed. Please try again.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative min-h-screen flex flex-col"
      style={{
        backgroundImage: "url('/uploads/signup.png')",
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

      <div className="absolute inset-0 bg-linear-to-r from-[#0d1b3e]/10 via-[#0d1b3e]/65 to-[#0d1b3e]/95 z-0" />
      <Navbar />

      <div className="relative z-10 flex-1 flex items-center justify-end px-20 py-6">
        <form
          onSubmit={handleSignup}
          className="w-130 rounded-3xl p-10 shadow-2xl card-animate"
          style={{ background: "#c0392b" }}
        >
          <h1
            className="text-center text-[#0d1b3e] text-3xl font-black uppercase leading-tight mb-8 tracking-wide"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Sign Up to Your<br />Account
          </h1>

          <div className="mb-5">
            <label className="block text-[#0d1b3e] font-medium text-sm mb-2">Username :</label>
            <input
              name="username"
              value={form.username}
              onChange={handle}
              placeholder="maya_adhi123"
              className="w-full px-5 py-3 rounded-full bg-white/95 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-[#0d1b3e]/30 placeholder-gray-400"
            />
          </div>

          <div className="mb-5">
            <label className="block text-[#0d1b3e] font-medium text-sm mb-2">Email Address :</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handle}
              placeholder="maya123@gmail.com"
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

          <div className="flex items-center justify-between gap-3">
            <p className="text-white/90 text-xs leading-relaxed">
              Already have an account?<br />
              <button
                type="button"
                onClick={() => navigate("/")}
                className="text-white font-semibold underline hover:text-white/90"
              >
                Login now
              </button>
            </p>
            <button
              type="submit"
              disabled={loading}
              className="bg-[#0d1b3e] text-white px-8 py-3 rounded-full text-sm font-bold tracking-widest hover:bg-[#1a2d5a] active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {loading ? "Creating..." : "SIGN UP"}
            </button>
          </div>
        </form>
      </div>

      <Footer />
    </div>
  );
}