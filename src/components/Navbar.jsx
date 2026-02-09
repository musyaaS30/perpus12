import React, { useState } from "react";
import { Home, Search, BookOpen, Users } from "lucide-react";

const Navbar = () => {
  const [activeTab, setActiveTab] = useState("Beranda");

  const menuItems = [
    { name: "Beranda", icon: <Home size={18} /> },
    { name: "Cari Buku", icon: <Search size={18} /> },
    { name: "Peminjaman", icon: <BookOpen size={18} /> },
    { name: "Users", icon: <Users size={18} /> },
  ];

  return (
    <nav className="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-100 shadow-sm">
      
      {/* KIRI: Logo & Brand */}
      <div className="flex items-center gap-3">
        <div className="bg-[#272343] text-white p-2 rounded-lg shadow-md">
          <BookOpen size={22} />
        </div>
        <h1 className="text-xl font-bold text-[#272343] tracking-tighter">
          PERPUS12
        </h1>
      </div>

      {/* KANAN: Menu Items */}
      <div className="flex items-center gap-1 md:gap-4">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActiveTab(item.name)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 font-semibold ${
              activeTab === item.name
                ? "bg-[#e3e8ff] text-[#4f46e5]" // Warna ungu muda sesuai gambar
                : "text-gray-500 hover:bg-gray-50 hover:text-[#272343]"
            }`}
          >
            {item.icon}
            <span className="hidden sm:inline text-sm">{item.name}</span>
          </button>
        ))}
      </div>
      
    </nav>
  );
};

export default Navbar;