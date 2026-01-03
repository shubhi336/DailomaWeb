import { Link } from "react-router-dom";

export default function Sidebar({ open, onClose, menuItems }) {
  if (!open) {
    return null;
  }

  return (
    <>
      <div className="fixed inset-0 z-10" onClick={onClose} />
      <div
        className="fixed top-22 left-0 h-[calc(100vh-88px)] w-72 z-30 sidebar-animate flex flex-col pt-30"
        style={{ background: "rgba(10,18,40,0.85)", backdropFilter: "blur(10px)" }}
      >
        <nav className="flex flex-col px-10 gap-10">
          {menuItems.map((item) => {
            const menuItem = typeof item === "string" ? { label: item, path: "#" } : item;

            return (
            <Link
              key={menuItem.label}
              to={menuItem.path}
              className="text-white text-3xl font-light tracking-wide hover:text-yellow-300 transition-colors"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              onClick={onClose}
            >
              {menuItem.label}
            </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
