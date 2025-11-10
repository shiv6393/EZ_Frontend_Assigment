import React, { useState } from "react";
import { Mail, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: "Services", path: "/services" },
    { name: "Their Stories", path: "/StoriesSection" },
    { name: "Our Story", path: "/ourstory" },
    { name: "Varnan", path: "/varnan" },
  ];

  const handleNavClick = (path) => {
    setIsOpen(false);
    navigate(path);
  };

  return (
    <>
      {/* MAIN NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#FFFBFB]/80 backdrop-blur-lg border-b border-[#0F3255]/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-20 lg:h-24">

            {/* LOGO */}
            <a href="/" className="flex-shrink-0">
              <img
                src="/VFilms Logo.png"
                alt="V Films Logo"
                className="h-12 w-auto sm:h-14 lg:h-16 object-contain"
                loading="eager"
              />
            </a>

            {/* DESKTOP NAV */}
            <div className="hidden lg:flex items-center space-x-10">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.path)}
                  className="text-[#0F3255] text-lg font-serif font-medium hover:text-[#d14529] transition-colors duration-300 cursor-pointer"
                >
                  {link.name}
                </button>
              ))}

              {/* ✅ FIXED “Let’s Talk” BUTTON */}
              <button
                onClick={() => navigate("/LetsTalk")}
                className="flex items-center gap-2 bg-[#d14529] text-white px-6 py-3 rounded-full text-base font-medium hover:bg-[#b83c21] transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Let’s Talk
                <Mail className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </div>

            {/* MOBILE TOGGLE */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-[#0F3255]/5 transition"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-7 h-7 text-[#0F3255]" strokeWidth={2.5} />
              ) : (
                <Menu className="w-7 h-7 text-[#0F3255]" strokeWidth={2.5} />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`fixed inset-x-0 top-20 bg-[#FFFBFB]/95 backdrop-blur-xl border-b border-[#0F3255]/20 shadow-2xl transition-all duration-500 ease-in-out ${
            isOpen
              ? "translate-y-0 opacity-100 visible"
              : "-translate-y-full opacity-0 invisible"
          }`}
        >
          <div className="px-6 py-8 space-y-6">
            {navLinks.map((link, index) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.path)}
                className="block w-full text-left text-2xl font-serif font-medium text-[#0F3255] hover:text-[#d14529] transition-colors py-3 border-b border-[#0F3255]/10 last:border-0"
                style={{
                  animation: isOpen ? `slideDown 0.5s ease-out ${index * 0.1}s both` : "none",
                }}
              >
                {link.name}
              </button>
            ))}

            {/* ✅ MOBILE “Let’s Talk” BUTTON */}
            <button
              onClick={() => {
                setIsOpen(false);
                navigate("/LetsTalk");
              }}
              className="flex items-center justify-center gap-3 w-full bg-[#d14529] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-[#b83c21] transition-all duration-300 mt-8 shadow-xl"
            >
              Let’s Talk
              <Mail className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </nav>

      {/* Body padding */}
      <style jsx global>{`
        body {
          padding-top: 80px;
        }
        @media (min-width: 1024px) {
          body {
            padding-top: 96px;
          }
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}
