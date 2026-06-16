"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0D0D0D]/95 backdrop-blur-md border-b border-[#2A2A2A] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-3xl">👑</span>
          <div>
            <div
              className="font-display text-xl sm:text-2xl text-gradient-amber leading-none"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              Singh Chicken
            </div>
            <div className="text-[10px] text-[#FFB800]/70 tracking-widest hidden sm:block">
              TASTE THAT STAYS WITH YOU
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[#FFF5E4]/80 hover:text-[#FF6B00] transition-colors duration-300 text-sm font-medium tracking-wide uppercase"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={`https://wa.me/917499015681?text=Hi! I'd like to place an order from Singh Chicken.`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#FF6B00] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#e85e00] transition-all duration-300 flex items-center gap-2 amber-glow"
          >
            <span>📱</span> Order Now
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 z-50"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-[#FF6B00] transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#FF6B00] transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#FF6B00] transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 bg-[#0D0D0D]/98 flex flex-col items-center justify-center gap-8 transition-all duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="text-3xl font-display text-[#FFF5E4] hover:text-[#FF6B00] transition-colors"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            {link.label}
          </Link>
        ))}
        <a
          href={`https://wa.me/917499015681?text=Hi! I'd like to place an order.`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
          className="mt-4 bg-[#FF6B00] text-white px-8 py-3 rounded-full text-lg font-semibold flex items-center gap-3"
        >
          📱 Order on WhatsApp
        </a>
      </div>
    </nav>
  );
}
