export default function Navbar() {
  return (
    <nav className="relative z-10 flex justify-between items-center px-30 py-6  ">
      <div className="flex gap-30">
        {["Home", "About Us", "Help"].map((link) => (
          <a
            key={link}
            href="#"
            className="text-white/80 hover:text-white text-sm font-light tracking-wide transition-colors"
          >
            {link}
          </a>
        ))}
      </div>
      <div className="flex items-center gap-3" style={{ fontFamily: "'Playfair Display', serif" }}>
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-sm text-white"
          style={{ background: "radial-gradient(circle at 40% 40%, #d4af37, #8b6914)" }}
        >
          ✦
        </div>
        <span className="text-white font-bold tracking-[3px] text-lg">DAILOMA</span>
      </div>
    </nav>
  );
}
