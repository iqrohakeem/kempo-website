import logoKemop from "../../../assets/logokemop.png";
import { useState } from "react";
import { IoMenu, IoClose } from "react-icons/io5";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="bg-linear-to-r from-red-500  to-red-900 text-white w-full md:hidden z-50 relative">
      <div className="flex items-center justify-between px-4 h-18">
        <div className="flex items-center gap-3">
          <img src={logoKemop} alt="Logo Kempo" className="w-12 h-12" />
          <h1 className="text-base font-bold">SHORINJI KEMPO UNPAD</h1>
        </div>
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-white focus:outline-none"
          style={{ background: "none", border: "none", outline: "none" }}
        >
          {isMenuOpen ? <IoClose size={28} /> : <IoMenu size={28} />}
        </button>
      </div>
      {isMenuOpen && (
        <div className="absolute inset-x-0 top-[72px] bottom-0 z-40">
          <div className="px-4 pb-3 backdrop-blur-lg bg-linear-to-r from-red-500/80 to-red-900/80 divide-y divide-red flex flex-col rounded-b-2xl">
            <Link to="/" className="text-left py-2">
              Home
            </Link>
            <Link to="/gallery" className="text-left py-2">
              Galeri
            </Link>
            <Link to="/register" className="text-left py-2">
              Daftar Sekarang
            </Link>
            <Link to="/faq" className="text-left py-2">
              FAQ
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
