import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AdminNavbar from "../components/Navbar";
import AdminSidebar from "../components/Sidebar";
import api from "../../../api/axios";

export default function AdminBookedCaterers() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = async () => {
    try {
      const res = await api.get("/admin/bookings/caterers");
      setBookings(res.data.data);
    } catch {
      toast.error("Failed to load caterer bookings.");
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (id) => {
    try {
      await api.delete(`/admin/bookings/caterers/${id}`);
      setBookings((prev) => prev.filter((b) => b.id !== id));
      toast.success("Booking cancelled.");
    } catch {
      toast.error("Failed to cancel booking.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0d1b3e", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;700&display=swap');`}</style>
      <AdminNavbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="relative z-10 flex-1 flex flex-col items-center px-8 py-10">
        <h1 className="text-white text-5xl font-black italic mb-10" style={{ fontFamily: "'Playfair Display', serif" }}>Booked Caterers</h1>
        {loading ? (
          <div className="flex items-center justify-center h-64"><p className="text-gray-400 animate-pulse text-xl">Loading...</p></div>
        ) : bookings.length === 0 ? (
          <div className="flex items-center justify-center h-64"><p className="text-gray-400 font-semibold text-xl">No Booked Caterers</p></div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 w-full max-w-5xl">
            {bookings.map((b) => (
              <div key={b.id} className="bg-white rounded-3xl p-6 shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-xl">👤</div>
                  <span className="text-black font-bold text-lg">{b.username}</span>
                </div>
                <div className="flex gap-4">
                  <img src={b.caterer_image} alt={b.caterer_name} className="w-40 h-32 object-cover rounded-xl" />
                  <div className="flex-1">
                    <p className="text-gray-500 text-xs">{b.caterer_name}</p>
                    <p className="text-black font-bold text-base">{b.caterer_specialty}</p>
                    <p className="text-red-600 text-sm font-medium">{b.caterer_price}</p>
                    <p className="text-gray-600 text-xs mt-2">Plates:</p>
                    <p className="text-black font-bold text-lg">{b.plates}</p>
                    <div className="mt-2 px-3 py-1 border border-gray-300 rounded text-xs text-gray-600 inline-block">
                      {new Date(b.booking_date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <button onClick={() => cancelBooking(b.id)} className="mt-4 bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-2 rounded-lg transition-all active:scale-95">
                  Cancel Request
                </button>
              </div>
            ))}
          </div>
        )}
        <button onClick={() => navigate("/admin/dashboard")} className="mt-10 border-2 border-red-600 text-red-600 font-bold px-8 py-2 rounded-lg hover:bg-red-600 hover:text-white transition-all">
          Go back -&gt;
        </button>
      </main>
    </div>
  );
}
