import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
// TAMBAHKAN IMPORT INI:
import { Link } from "react-router-dom"; 
import readingBook from "../assets/images/reading.png";
import { ChevronRight, Book, LayoutGrid } from "lucide-react";

const BookGallery = () => {
  const [buku, setBuku] = useState([]);
  const [kategori, setKategori] = useState([]);
  const [loading, setLoading] = useState(true);
  const [kategoriAktif, setKategoriAktif] = useState("Semua");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Menggunakan path /shared/ sesuai log error kamu
        const [resBuku, resKategori] = await Promise.all([
          axios.get("http://localhost/perpusapi/shared/buku.php"),
          axios.get("http://localhost/perpusapi/shared/kategori.php")
        ]);
        
        setBuku(resBuku.data);
        setKategori(resKategori.data);
        setLoading(false);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const bukuDifilter =
    kategoriAktif === "Semua"
      ? buku
      : buku.filter((b) => b.nama_kategori === kategoriAktif);

  if (loading)
    return <div className="p-10 text-center">Memuat koleksi buku...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 font-sans">
      {/* HERO BANNER - (Tetap sama) */}
      <div className="relative w-full bg-gradient-to-r from-[#FFD803] to-[#7196FF] rounded-[40px] p-10 lg:p-16 overflow-hidden mb-12 shadow-xl border border-white/20">
        <div className="relative z-10 lg:w-2/3">
          <h1 className="text-4xl lg:text-5xl font-black text-[#272343] mb-4">
            Selamat datang di PERPUS12!
          </h1>
          <p className="text-[#272343]/80 text-xl mb-8 font-medium">
            Jelajahi koleksi buku perpustakaan kami!
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-md">
              <Book size={20} className="text-[#272343]" />
              <span className="font-bold text-[#272343]">+{buku.length} Koleksi buku</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-md">
              <LayoutGrid size={20} className="text-[#272343]" />
              <span className="font-bold text-[#272343]">+{kategori.length} Kategori</span>
            </div>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 w-1/2 lg:w-1/3 opacity-90 hidden md:block">
          <img src={readingBook} alt="People reading" className="w-80 object-contain" />
        </div>
      </div>

      {/* FILTER KATEGORI - (Tetap sama) */}
      <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide mb-8">
        <button
          onClick={() => setKategoriAktif("Semua")}
          className={`px-8 py-2.5 rounded-full border-2 transition-all font-bold whitespace-nowrap ${
            kategoriAktif === "Semua" ? "bg-[#272343] text-white border-[#272343]" : "bg-white text-gray-400 border-gray-100 hover:border-gray-300"
          }`}
        >
          Semua
        </button>
        {kategori.map((kat) => (
          <button
            key={kat.id_kategori}
            onClick={() => setKategoriAktif(kat.nama_kategori)}
            className={`px-8 py-2.5 rounded-full border-2 transition-all font-bold whitespace-nowrap ${
              kategoriAktif === kat.nama_kategori ? "bg-[#272343] text-white border-[#272343]" : "bg-white text-gray-400 border-gray-100 hover:border-gray-300"
            }`}
          >
            {kat.nama_kategori}
          </button>
        ))}
      </div>

      {/* GRID BUKU - PERBAIKAN DI SINI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {bukuDifilter.length > 0 ? (
          bukuDifilter.map((item) => (
            /* Link harus membungkus setiap elemen card secara individual di dalam map */
            <Link to={`/detail/${item.id_buku}`} key={item.id_buku}>
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="cursor-pointer group bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-50 flex flex-col hover:shadow-2xl transition-all duration-300 h-full"
              >
                {/* Sampul Buku */}
                <div className="h-[280px] w-full bg-gray-100 relative overflow-hidden">
                  <img
                    src={item.image_buku ? (item.image_buku.startsWith("http") ? item.image_buku : `http://localhost/perpusapi/images/${item.image_buku}`) : "/images/placeholder-book.jpg"}
                    alt={item.judul}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => { e.target.src = "/images/placeholder-book.jpg"; }}
                  />
                </div>

                {/* Info Buku */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 text-[10px] font-bold rounded-md uppercase mb-2 tracking-widest">
                      {item.nama_kategori}
                    </span>
                    <h3 className="text-lg font-black text-[#272343] leading-tight mb-1 truncate" title={item.judul}>
                      {item.judul}
                    </h3>
                    <p className="text-gray-400 text-sm font-medium mb-4 truncate">
                      {item.penulis}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t pt-4">
                    <div>
                      <p className="text-green-500 text-xs font-bold">Tersedia</p>
                      <p className="text-gray-400 text-[10px]">({item.stok})</p>
                    </div>
                    <div className="text-gray-300 group-hover:text-[#272343] transition-colors">
                      <ChevronRight size={20} />
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-gray-400 italic">
            Belum ada buku di kategori ini.
          </div>
        )}
      </div>
    </div>
  );
};

export default BookGallery;