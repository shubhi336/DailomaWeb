import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../../../api/axios";

export default function CaterersPage() {
	const [search, setSearch] = useState("");
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const [selected, setSelected] = useState(null);
	const [plates, setPlates] = useState(1);
	const [date, setDate] = useState("");
	const [caterers, setCaterers] = useState([]);
	const [loading, setLoading] = useState(true);
	const [booking, setBooking] = useState(false);

	const menuItems = [
		{ label: "Caterers", path: "/landing/Caterers" },
		{ label: "Venues", path: "/landing/Venues" },
		{ label: "Decorators", path: "/landing/Decorators" },
		{ label: "Car Renters", path: "/landing/car" },
	];

	useEffect(() => {
		const fetchCaterers = async () => {
			try {
				const res = await api.get("/caterers");
				setCaterers(res.data.data);
			} catch {
				toast.error("Failed to load caterers. Please try again.");
			} finally {
				setLoading(false);
			}
		};
		fetchCaterers();
	}, []);

	const handleBook = async () => {
		if (!date) { toast.error("Please select a date."); return; }
		setBooking(true);
		try {
			await api.post("/bookings/caterers", {
				caterer_id: selected.id,
				caterer_name: selected.name,
				caterer_specialty: selected.specialty,
				caterer_price: selected.price_label,
				caterer_image: selected.image_url,
				plates,
				booking_date: date,
			});
			toast.success(`🎉 ${selected.name} booked for ${plates} plates on ${date}!`);
			setSelected(null);
			setPlates(1);
			setDate("");
		} catch (err) {
			const msg = err.response?.data?.message || "Booking failed. Please try again.";
			toast.error(msg);
		} finally {
			setBooking(false);
		}
	};

	const filtered = caterers.filter(
		(c) =>
			c.name.toLowerCase().includes(search.toLowerCase()) ||
			c.specialty?.toLowerCase().includes(search.toLowerCase())
	);

	return (
		<div className="min-h-screen flex flex-col" style={{ background: "#0d1b3e", fontFamily: "'DM Sans', sans-serif" }}>
			<Navbar
				search={search}
				onSearchChange={(e) => setSearch(e.target.value)}
				onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
			/>
			<Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} menuItems={menuItems} />

			<main className="relative z-10 flex-1 flex flex-col items-center px-8 py-10">
				<h1 className="text-white text-5xl font-black italic mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
					Caterers
				</h1>

				{loading ? (
					<div className="flex items-center justify-center h-64">
						<div className="text-white text-xl animate-pulse">Loading caterers...</div>
					</div>
				) : !selected ? (
					<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full max-w-6xl">
						{filtered.map((item) => (
							<div
								key={item.id}
								onClick={() => setSelected(item)}
								className="rounded-2xl p-5 bg-white/10 border border-white/20 backdrop-blur-sm text-white cursor-pointer hover:bg-white/20 hover:scale-105 hover:shadow-xl hover:shadow-white/10 active:scale-95 transition-all duration-300 ease-out"
							>
								<img src={item.image_url} alt={item.name} className="w-full h-36 object-cover rounded-xl mb-4" />
								<h2 className="text-xl font-bold mb-2">{item.name}</h2>
								<p className="text-white/85 text-sm mb-1">{item.specialty}</p>
								<p className="text-yellow-300 font-semibold">{item.price_label}</p>
							</div>
						))}
					</div>
				) : (
					<div className="w-full max-w-4xl bg-white rounded-3xl p-8 shadow-2xl">
						<div className="flex flex-col md:flex-row gap-8">
							<img src={selected.image_url} alt={selected.name} className="w-full md:w-80 h-56 object-cover rounded-2xl" />
							<div className="flex-1">
								<p className="text-gray-500 text-sm mb-1">{selected.name}</p>
								<h2 className="text-black font-bold text-2xl mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
									{selected.specialty}
								</h2>
								<p className="text-red-600 font-semibold text-lg mb-6">{selected.price_label}</p>

								<div className="mb-4">
									<p className="text-black font-medium mb-2">Numbers of plates:</p>
									<div className="flex items-center gap-3">
										<button onClick={() => setPlates((p) => Math.max(1, p - 1))} className="w-8 h-8 border border-gray-300 rounded text-lg font-bold hover:bg-gray-100">{"<"}</button>
										<span className="w-12 text-center border border-gray-300 rounded py-1">{plates}</span>
										<button onClick={() => setPlates((p) => p + 1)} className="w-8 h-8 border border-gray-300 rounded text-lg font-bold hover:bg-gray-100">{">"}</button>
									</div>
								</div>

								<div className="mb-6">
									<input
										type="date"
										value={date}
										onChange={(e) => setDate(e.target.value)}
										className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-full text-gray-600 outline-none focus:border-red-500"
									/>
								</div>

								<button
									onClick={handleBook}
									disabled={booking}
									className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-2 rounded-lg transition-all disabled:opacity-60"
								>
									{booking ? "Booking..." : "Book"}
								</button>
							</div>
						</div>
					</div>
				)}

				<button
					onClick={() => setSelected(null)}
					className="mt-8 text-white font-semibold tracking-wider hover:text-yellow-300 transition-colors"
				>
					GO BACK -&gt;
				</button>
			</main>
		</div>
	);
}
