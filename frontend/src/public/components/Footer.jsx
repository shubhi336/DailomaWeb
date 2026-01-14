const contacts = [
  { icon: "📞", label: "Phone", value: "+123-456-7890" },
  { icon: "✉️", label: "E-Mail", value: "dailoma@gmail.com" },
  { icon: "🌐", label: "Website", value: "www.dailoma.com" },
  { icon: "🏠", label: "Address", value: "123 Anywhere St., Any City" },
];

export default function Footer() {
  return (
    <div className="relative z-10 flex flex-wrap gap-8 px-12 py-4">
      {contacts.map(({ icon, label, value }) => (
        <div key={label} className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm">
            {icon}
          </div>
          <div>
            <p className="text-white text-xs font-medium">{label}</p>
            <p className="text-white/60 text-xs">{value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
