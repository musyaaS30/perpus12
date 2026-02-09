import React from "react";

const HeadLogo = () => {
  return (
    <div className="fixed top-4 left-4 z-50">
      {/* <img
        src="/logo.png"
        alt="Logo"
        className="h-10 w-auto"
      /> */}

      <div className="flex items-center gap-2 mb-10 mx-10">
        <div className="bg-[#1e1b4b] text-white px-2 py-1 rounded font-bold">
          12
        </div>
        <span className="font-bold text-[#1e1b4b] tracking-widest">
          PERPUS12
        </span>
      </div>
    </div>
  );
};

export default HeadLogo;
