import { Link } from "react-router-dom";

export default function NavbarDesktop() {
  const navbarItems = [
    { label: "Home", link: "/" },
    { label: "Daftar", link: "/register" },
    { label: "FAQ", link: "/faq" },
  ];
  return (
    <div className="hidden md:flex justify-center items-center bg-linear-to-r from-red-500 to-red-900 shadow-xl text-white font-bold top-6 left-1/2 -translate-x-1/2 w-1/2 rounded-3xl z-50 fixed">
      <div className="flex items-center gap-10">
        {navbarItems.map((item) => (
          <Link key={item.link} to={item.link} className="px-4 py-3 rounded-3xl hover:bg-red-900 transition-all duration-300">
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
