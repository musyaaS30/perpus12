import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  User,
  BookOpen,
  Calendar,
  Languages,
  Hash,
  Info,
} from "lucide-react";

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [buku, setBuku] = useState(null);
  const [bukuSejenis, setBukuSejenis] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `http://localhost/perpusapi/api/buku.php?id=${id}`,
        );
        // Jika API kamu mengembalikan array, ambil index [0]
        const dataBuku = Array.isArray(res.data) ? res.data[0] : res.data;
        setBuku(dataBuku);

        // Fetch buku sejenis (berdasarkan kategori yang sama)
        const resAll = await axios.get(
          "http://localhost/perpusapi/api/buku.php",
        );
        const sejenis = resAll.data.filter(
          (b) => b.nama_kategori === dataBuku.nama_kategori && b.id_buku !== id,
        );
        setBukuSejenis(sejenis.slice(0, 4)); // Ambil 4 saja

        setLoading(false);
      } catch (error) {
        console.error("Gagal memuat detail:", error);
        setLoading(false);
      }
    };
    fetchDetail();
    window.scrollTo(0, 0); // Scroll ke atas saat ganti buku
  }, [id]);

  if (loading)
    return <div className="p-20 text-center">Memuat detail buku...</div>;
  if (!buku)
    return <div className="p-20 text-center">Buku tidak ditemukan.</div>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 font-sans">
      {/* Tombol Kembali */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-[#272343] font-bold mb-8 hover:opacity-70 transition-all"
      >
        <ChevronLeft size={24} /> Kembali
      </button>

      {/* Card Detail Utama */}
      <div className="bg-white rounded-[20px] border-2 border-gray-200 overflow-hidden flex flex-col md:flex-row p-8 lg:p-12 gap-12">
        {/* Sampul Buku */}
        <div className="w-full md:w-1/3 flex-shrink-0">
          <motion.img
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            src={
              buku.image_buku?.startsWith("http")
                ? buku.image_buku
                : `http://localhost/perpusapi/images/${buku.image_buku}`
            }
            alt={buku.judul}
            className="w-full rounded-[20px] border-2 border-gray-200 object-cover aspect-[3/4]"
          />
        </div>

        {/* Informasi Detail */}
        <div className="flex-1">
          <span className="px-4 py-1.5 bg-yellow-100 text-yellow-700 text-xs font-black rounded-full uppercase tracking-widest mb-4 inline-block">
            {buku.nama_kategori}
          </span>
          <h1 className="text-4xl lg:text-5xl font-black text-[#272343] mb-2 leading-tight">
            {buku.judul}
          </h1>
          <p className="text-xl text-gray-400 font-medium mb-8">
            {buku.penulis}
          </p>

          {/* Status Ketersediaan */}
          <div className="bg-[#E9EFFF] p-6 rounded-2xl flex items-center justify-between mb-10">
            <div>
              <p className="text-[#7196FF] text-sm font-bold">Ketersediaan</p>
              <p className="text-[#272343] text-lg font-black">
                Tersedia (3 dari {buku.stok})
              </p>
            </div>
            <button className="bg-[#2D5BFF] text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
              Pinjam buku
            </button>
          </div>

          {/* Spesifikasi Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12 mb-10">
            <InfoItem
              icon={<User size={20} />}
              label="Penulis"
              value={buku.penulis}
            />
            <InfoItem
              icon={<BookOpen size={20} />}
              label="Penerbit"
              value={buku.penerbit || "Bentang Pustaka"}
            />
            <InfoItem
              icon={<Calendar size={20} />}
              label="Tahun Terbit"
              value={buku.tahun_terbit}
            />
            <InfoItem
              icon={<Languages size={20} />}
              label="Bahasa"
              value="Indonesia"
            />
            <InfoItem
              icon={<Hash size={20} />}
              label="Halaman"
              value={`${buku.halaman} halaman`}
            />

            {/* PERUBAHAN DI SINI: Menggunakan ID buku untuk ISBN */}
            <InfoItem
              icon={<Info size={20} />}
              label="ISBN"
              value={`978-979-22-3274-${buku.id_buku}`}
            />
          </div>

          <div className="border-t pt-8">
            <h3 className="text-2xl font-black text-[#272343] mb-4">
              Deskripsi
            </h3>
            <p className="text-gray-500 leading-relaxed text-lg">
              {buku.deskripsi || "Tidak ada deskripsi untuk buku ini."}
            </p>
          </div>
        </div>
      </div>

      {/* Bagian Buku Sejenis */}
      <div className="mt-20">
        <h2 className="text-3xl font-black text-[#272343] mb-10">
          Buku sejenis
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {bukuSejenis.map((item) => (
            <Link
              to={`/detail/${item.id_buku}`}
              key={item.id_buku}
              className="group"
            >
              <div className="relative rounded-3xl overflow-hidden mb-4 shadow-md group-hover:shadow-xl transition-all">
                <img
                  src={
                    item.image_buku?.startsWith("http")
                      ? item.image_buku
                      : `http://localhost/perpusapi/images/${item.image_buku}`
                  }
                  className="w-full aspect-[3/4] object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h4 className="font-bold text-[#272343] truncate">
                {item.judul}
              </h4>
              <p className="text-sm text-gray-400">{item.penulis}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

// Sub-komponen untuk info detail
const InfoItem = ({ icon, label, value }) => (
  <div className="flex items-start gap-4">
    <div className="text-gray-400 mt-1">{icon}</div>
    <div>
      <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">
        {label}
      </p>
      <p className="text-[#272343] font-bold">{value}</p>
    </div>
  </div>
);

export default BookDetail;
