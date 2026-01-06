import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AdminNavbar from "../components/Navbar";
import AdminSidebar from "../components/Sidebar";
import api from "../../../api/axios";

export default function AdminHelpRequests() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [requests, setRequests] = useState([]);
  const [respondingTo, setRespondingTo] = useState(null);
  const [response, setResponse] = useState("");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => { fetchRequests(); }, []);

  const fetchRequests = async () => {
    try {
      const res = await api.get("/admin/help");
      setRequests(res.data.data);
    } catch { toast.error("Failed to load help requests."); }
    finally { setLoading(false); }
  };

  const handleRespond = (id) => {
    setRespondingTo(id);
    setResponse("");
  };

  const sendResponse = async () => {
    if (!response.trim()) { toast.error("Please type a response."); return; }
    setSending(true);
    try {
      await api.patch(`/admin/help/${respondingTo}/respond`, { response });
      setRequests((prev) => prev.filter((r) => r.id !== respondingTo));
      setRespondingTo(null);
      setResponse("");
      toast.success("Response sent successfully! ✅");
    } catch { toast.error("Failed to send response."); }
    finally { setSending(false); }
  };

  const dismissRequest = async (id) => {
    try {
      await api.delete(`/admin/help/${id}`);
      setRequests((prev) => prev.filter((r) => r.id !== id));
      toast.success("Request closed.");
    } catch { toast.error("Failed to close request."); }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0d1b3e", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;700&display=swap');`}</style>
      <AdminNavbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="relative z-10 flex-1 flex flex-col items-center px-8 py-10">
        <h1 className="text-white text-5xl font-black italic mb-10" style={{ fontFamily: "'Playfair Display', serif" }}>Help Requests</h1>
        {loading ? (
          <div className="flex items-center justify-center h-64"><p className="text-gray-400 animate-pulse text-xl">Loading...</p></div>
        ) : requests.length === 0 ? (
          <div className="flex items-center justify-center h-64"><p className="text-gray-400 font-semibold text-xl">No Help Requests</p></div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 w-full max-w-5xl">
            {requests.map((r) => (
              <div key={r.id} className="bg-white rounded-3xl p-6 shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-xl">👤</div>
                  <div>
                    <span className="text-black font-bold text-lg block">{r.username || r.email}</span>
                    <span className="text-gray-500 text-xs">{r.email}</span>
                  </div>
                </div>
                <p className="text-gray-700 text-sm whitespace-pre-line mb-4">{r.message}</p>
                {respondingTo === r.id ? (
                  <div className="flex flex-col gap-2">
                    <textarea
                      value={response}
                      onChange={(e) => setResponse(e.target.value)}
                      placeholder="Type your response..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-red-500 resize-none"
                      rows={3}
                    />
                    <div className="flex gap-2">
                      <button onClick={sendResponse} disabled={sending} className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-2 rounded-lg transition-all disabled:opacity-60">
                        {sending ? "Sending..." : "Send"}
                      </button>
                      <button onClick={() => setRespondingTo(null)} className="bg-gray-300 hover:bg-gray-400 text-black font-bold px-6 py-2 rounded-lg transition-all">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <button onClick={() => handleRespond(r.id)} className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-2 rounded-lg transition-all active:scale-95">Respond</button>
                    <button onClick={() => dismissRequest(r.id)} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold px-6 py-2 rounded-lg transition-all active:scale-95">Close</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        <button onClick={() => navigate("/admin/dashboard")} className="mt-10 border-2 border-red-600 text-red-600 font-bold px-8 py-2 rounded-lg hover:bg-red-600 hover:text-white transition-all">Go back -&gt;</button>
      </main>
    </div>
  );
}
