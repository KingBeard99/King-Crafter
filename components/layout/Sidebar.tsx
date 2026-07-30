const menu = [
  "🏠 Dashboard",
  "📦 Inventario",
  "🏭 Producción",
  "🔥 Focus",
  "📜 Historial",
  "💰 Calculadora",
  "⚙ Configuración",
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-[#181818] border-r border-neutral-800 p-6 h-screen">
      <h1 className="text-3xl font-bold text-yellow-500">
        👑 King Crafter
      </h1>

      <p className="text-gray-500 mb-8">by Birr</p>

      <nav className="space-y-2">
        {menu.map((item) => (
          <button
            key={item}
            className="w-full rounded-lg p-3 text-left text-gray-300 hover:bg-neutral-800 hover:text-yellow-400 transition"
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}