import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PanaImage from "../assets/images/pana.png"

const RegisterPage = () => {
  const [role, setRole] = useState("Siswa");
  const [nis, setNis] = useState("");
  const [nip, setNip] = useState("");

  // Fungsi agar hanya angka yang bisa masuk
  const handleNumberChange = (e, setter) => {
    const value = e.target.value;
    // Regex: hanya simpan jika input adalah angka
    if (/^\d*$/.test(value)) {
      setter(value);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#f8f9fa] flex flex-col lg:flex-row items-center justify-center p-6 lg:p-20 font-sans">
      {/* SISI KIRI: Ilustrasi & Teks (Sembunyi di HP jika terlalu sempit, atau taruh di atas) */}
      <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left mb-12 lg:mb-0">
        <h1 className="text-4xl lg:text-5xl font-bold text-[#272343] mb-4">
          Daftar Akun Baru
        </h1>
        <p className="text-gray-500 max-w-sm mb-8">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Et distinctio
          minima laborum similique sint, libero aliquam architecto aperiam iure
          iusto?
        </p>

        {/* Ilustrasi */}
        <div className="relative w-full max-w-md">
          <img src={PanaImage} alt="Illustration" className="w-full h-auto" />
        </div>
      </div>

      {/* SISI KANAN: Form Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg bg-white rounded-3xl shadow-xl p-8 lg:p-10 border-2 border-[#272343]"
      >
        <form className="space-y-5">
          {/* Toggle Role */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Daftar Sebagai
            </label>
            <div className="grid grid-cols-2 gap-4">
              {["Siswa", "Guru"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRole(item)}
                  className={`py-3 rounded-xl border-2 transition-all font-semibold ${
                    role === item
                      ? "border-[#272343] bg-gray-50 text-[#272343]"
                      : "border-gray-200 text-gray-400"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Input Fields */}
          <InputField label="Nama lengkap" placeholder="Nama lengkap anda" />

          <AnimatePresence mode="wait">
            {role === "Siswa" ? (
              <motion.div
                key="siswa"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
              >
                <InputField
                  label="NIS"
                  placeholder="Nomor induk siswa (Min. 5 digit)"
                  inputMode="numeric"
                  value={nis}
                  onChange={(e) => handleNumberChange(e, setNis)}
                  maxLength={10} // Batas maksimal NIS (opsional)
                />
                {nis.length > 0 && nis.length < 5 && (
                  <span className="text-xs text-red-500 ml-1">
                    Minimal 5 angka
                  </span>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="guru"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
              >
                <InputField
                  label="NIP"
                  placeholder="Nomor induk pegawai (Min. 18 digit)"
                  inputMode="numeric"
                  value={nip}
                  onChange={(e) => handleNumberChange(e, setNip)}
                  maxLength={18} // Sesuai standar NIP biasanya 18 digit
                />
                {nip.length > 0 && nip.length < 18 && (
                  <span className="text-xs text-red-500 ml-1">
                    Minimal 18 angka
                  </span>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <InputField label="Email" placeholder="nama@gmail.com" type="email" />
          <InputField
            label="Password"
            placeholder="Minimal 6 karakter"
            type="password"
          />
          <InputField
            label="Konfirmasi Password"
            placeholder="Ulangi password"
            type="password"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#FFD803] hover:bg-[#f0cc00] py-4 rounded-full border-2 border-[#272343] font-bold text-[#272343] shadow-lg transition-transform active:scale-95 mt-4"
          >
            + Daftar
          </button>
        </form>
      </motion.div>
    </div>
  );
};

// Reusable Input Component
const InputField = ({ label, placeholder, type = "text" }) => (
  <div className="flex flex-col">
    <label className="text-sm font-medium text-gray-700 mb-1 ml-1">
      {label}
    </label>
    <input
      type={type}
      placeholder={placeholder}
      className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-[#272343] focus:outline-none transition-colors bg-gray-50/50"
    />
  </div>
);

export default RegisterPage;
