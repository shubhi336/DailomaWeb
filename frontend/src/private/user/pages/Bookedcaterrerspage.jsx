import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../../../api/axios";

export default function BookedCaterersPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await api.get("/bookings/caterers/my");
      setBookings(res.data.data);
    } catch {
      toast.error("Failed to load your caterer bookings.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    try {
      await api.delete(`/bookings/caterers/${id}`);
      setBookings((prev) => prev.filter((b) => b.id !== id));
      toast.success("Booking cancelled.");
    } catch {
      toast.error("Failed to cancel booking.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0d1b3e", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;700&display=swap');
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        .fade-up{animation:fadeUp 0.4s ease both}
      `}</style>

      <Navbar onSidebarToggle={() => setSidebarOpen(!sidebarOpen)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex items-center justify-center px-8 py-10">
        <div className="w-full max-w-4xl bg-white rounded-3xl p-10 shadow-2xl min-h-[500px] fade-up">
          <h1 className="text-black font-black text-5xl text-center mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>Booked Caterers</h1>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <p className="text-gray-400 animate-pulse text-xl">Loading...</p>
            </div>
          ) : bookings.length === 0 ? (
            <div className="flex items-center justify-center h-64">
              <p className="text-gray-400 font-semibold text-xl">No Booked Caterers</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-5">
              {bookings.map((b) => (
                <div key={b.id} className="border-2 border-black rounded-2xl overflow-hidden" style={{ background: "#f0f4f8" }}>
                  <div className="flex gap-3 p-3">
                    <img src={b.caterer_image} alt={b.caterer_name} className="w-28 h-20 object-cover rounded-xl flex-shrink-0" />
                    <div>
                      <p className="text-gray-500 text-xs">{b.caterer_name}</p>
                      <p className="text-black font-bold text-base">{b.caterer_specialty}</p>
                      <p className="text-red-600 text-xs font-medium">{b.caterer_price}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-4 pb-4">
                    <div>
                      <p className="text-black font-bold text-sm">Date: {new Date(b.booking_date).toLocaleDateString()}</p>
                      <p className="text-black font-bold text-sm">Plates: {b.plates}</p>
                    </div>
                    <button
                      onClick={() => handleCancel(b.id)}
                      className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-2 rounded-full text-sm transition-all active:scale-95"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}