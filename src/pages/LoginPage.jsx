import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PanaImage from "../assets/images/pana.png";


const LoginPage = () => {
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
          Masuk Ke akun anda
        </h1>
        <p className="text-gray-500 max-w-sm mb-8">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Et distinctio
          minima laborum similique sint, libero aliquam architecto aperiam iure
          iusto?
        </p>

        {/* Ilustrasi */}
        <div className="relative w-full max-w-md">
          <img
            src={PanaImage}
            alt="Illustration"
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* SISI KANAN: Form Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full border-2 border-[#272343] max-w-lg bg-white rounded-3xl shadow-xl p-8 lg:p-10"
      >
        <form className="space-y-5">
          {/* Toggle Role */}

          {/* Input Fields */}

          <InputField label="Email" placeholder="nama@gmail.com" type="email" />
          <InputField
            label="Password"
            placeholder="Minimal 6 karakter"
            type="password"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#FFD803] hover:bg-[#f0cc00] py-4 rounded-full border-2 border-[#272343] font-bold text-[#272343] shadow-lg transition-transform active:scale-95 mt-4"
          >
            + Masuk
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

export default LoginPage;
