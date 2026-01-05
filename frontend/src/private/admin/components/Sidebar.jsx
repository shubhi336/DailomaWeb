import { Link, useNavigate } from "react-router-dom";

export default function AdminSidebar({ open, onClose }) {
  const navigate = useNavigate();

  const menuItems = [
    { label: "Caterers", path: "/admin/booked-caterers" },
    { label: "Venues", path: "/admin/booked-venues" },
    { label: "Decorators", path: "/admin/booked-decorators" },
    { label: "Car Renters", path: "/admin/booked-cars" },
  ];

  const handleLogout = () => {
    navigate("/admin");
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-30 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Sidebar panel */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 z-40 flex flex-col transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          background: "linear-gradient(180deg, rgba(30,30,30,0.97) 0%, rgba(20,20,20,0.98) 100%)",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/70 hover:text-white text-2xl"
        >
          ×
        </button>

        {/* Menu items */}
        <nav className="flex flex-col gap-2 mt-20 px-6">
          {menuItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              onClick={onClose}
              className="text-white text-xl font-medium py-3 px-2 rounded-lg hover:bg-white/10 transition-colors"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Logout button at bottom */}
        <div className="mt-auto mb-8 px-6">
          <button
            onClick={handleLogout}
            className="w-full bg-white text-black font-bold py-3 px-6 rounded-full hover:bg-gray-100 transition-colors"
          >
            Log out -&gt;
          </button>
        </div>
      </aside>
    </>
  );
}
