import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState("#");

  const links = [
    { href: "#", label: "الرئيسية" },
    { href: "#service", label: "الخدمات" },
    { href: "#instructions", label: "الإرشادات" },
    { href: "#location", label: "الموقع" },
  ];
  return (
    <nav className="flex items-center justify-between container py-6 relative z-50">
      <div className="text-xl font-bold">
        <img src={logo} alt="logo" className="" />
      </div>

      {/* روابط القائمة الكبيرة */}
      <ul className="hidden md:flex gap-10 text-sm font-normal text-primary">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={() => setActive(link.href)}
              className={`transition-all ${
                active === link.href
                  ? "text-blue-400 underline"
                  : "text-primary hover:text-blue-400"
              }`}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* زر تسجيل الدخول */}
      <div className="hidden md:block">
        <Link to="/login">
          <button className="text-secondary px-4 py-1.5 rounded-lg border border-secondary text-[18px]">
            تسجيل الدخول
          </button>
        </Link>
      </div>

      {/* أيقونة القائمة للهاتف */}
      <div className="md:hidden text-primary">
        <button onClick={() => setIsOpen(true)}>
          <Menu size={28} />
        </button>
      </div>

      {/* شاشة القائمة الكاملة عند فتح المينو */}
      {isOpen && (
        <div className="fixed inset-0 bg-white flex flex-col items-center justify-center gap-6 text-primary z-50">
          {/* زر الإغلاق في أعلى اليمين */}
          <button
            className="absolute top-4 right-4 text-primary"
            onClick={() => setIsOpen(false)}
          >
            <X size={32} />
          </button>

          {/* روابط الجوال */}
          <a
            href="#"
            className="text-lg hover:text-blue-400"
            onClick={() => setIsOpen(false)}
          >
            الموقع
          </a>
          <a
            href="#instructions"
            className="text-lg hover:text-blue-400"
            onClick={() => setIsOpen(false)}
          >
            الارشادات
          </a>
          <a
            href="#service"
            className="text-lg hover:text-blue-400"
            onClick={() => setIsOpen(false)}
          >
            الخدمات
          </a>
          <a
            href="#"
            className="text-lg hover:text-blue-400"
            onClick={() => setIsOpen(false)}
          >
            الرئسية
          </a>
          <Link to="/login">
            <button
              onClick={() => setIsOpen(false)}
              className="mt-2 text-secondary px-4 py-1.5 rounded-lg border border-secondary text-[18px]"
            >
              تسجيل الدخول
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
}
