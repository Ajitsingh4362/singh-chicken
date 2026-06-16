"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { menuData } from "@/data/menu";

const PHONE = "917499015681";

type SimpleItem = { name: string; price: number | null };
type HalfFullItem = { name: string; half: number | null; full: number | null };
type QHFItem = { name: string; quarter: number; half: number; full: number };

function buildOrderText(itemName: string) {
  return encodeURIComponent(`Hi Singh Chicken! 🍗 I'd like to order: ${itemName}\n\nPlease confirm price and availability.`);
}

function SimpleMenuCard({ items, color }: { items: SimpleItem[]; color: string }) {
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div
          key={item.name}
          className="flex items-center justify-between gap-4 py-3 border-b border-[#1a1a1a] group"
        >
          <span className="text-[#FFF5E4]/80 text-sm sm:text-base group-hover:text-[#FFF5E4] transition-colors">
            {item.name}
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-[#FFB800] font-bold text-sm whitespace-nowrap">
              {item.price ? `₹${item.price}` : "Ask Price"}
            </span>
            <a
              href={`https://wa.me/${PHONE}?text=${buildOrderText(item.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] text-xs px-2.5 py-1 rounded-full hover:bg-[#25D366] hover:text-white transition-all duration-200 whitespace-nowrap"
            >
              Order
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

function HalfFullCard({ items }: { items: HalfFullItem[] }) {
  return (
    <div>
      <div className="grid grid-cols-3 text-[10px] text-[#FFF5E4]/30 uppercase tracking-widest pb-2 border-b border-[#2A2A2A] mb-1">
        <span>Item</span>
        <span className="text-center">Half</span>
        <span className="text-right">Full</span>
      </div>
      {items.map((item) => (
        <div
          key={item.name}
          className="grid grid-cols-3 items-center py-3 border-b border-[#1a1a1a] group"
        >
          <span className="text-[#FFF5E4]/80 text-sm group-hover:text-[#FFF5E4] transition-colors pr-2">
            {item.name}
          </span>
          <span className="text-[#FFB800] text-sm font-semibold text-center">
            {item.half ? `₹${item.half}` : "—"}
          </span>
          <div className="flex items-center justify-end gap-2">
            <span className="text-[#FFB800] text-sm font-semibold">
              {item.full ? `₹${item.full}` : "—"}
            </span>
            <a
              href={`https://wa.me/${PHONE}?text=${buildOrderText(item.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] text-[10px] px-2 py-0.5 rounded-full hover:bg-[#25D366] hover:text-white transition-all duration-200"
            >
              Order
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

function QHFCard({ items }: { items: QHFItem[] }) {
  return (
    <div>
      <div className="grid grid-cols-4 text-[10px] text-[#FFF5E4]/30 uppercase tracking-widest pb-2 border-b border-[#2A2A2A] mb-1">
        <span className="col-span-1">Item</span>
        <span className="text-center">Qtr</span>
        <span className="text-center">Half</span>
        <span className="text-right">Full</span>
      </div>
      {items.map((item) => (
        <div
          key={item.name}
          className="grid grid-cols-4 items-center py-3 border-b border-[#1a1a1a] group"
        >
          <div className="col-span-1 pr-2">
            <span className="text-[#FFF5E4]/80 text-xs sm:text-sm group-hover:text-[#FFF5E4] transition-colors block leading-tight">
              {item.name}
            </span>
            <a
              href={`https://wa.me/${PHONE}?text=${buildOrderText(item.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] text-[9px] px-1.5 py-0.5 rounded-full hover:bg-[#25D366] hover:text-white transition-all duration-200"
            >
              Order
            </a>
          </div>
          <span className="text-[#FFB800] text-xs sm:text-sm font-semibold text-center">₹{item.quarter}</span>
          <span className="text-[#FFB800] text-xs sm:text-sm font-semibold text-center">₹{item.half}</span>
          <span className="text-[#FFB800] text-xs sm:text-sm font-semibold text-right">₹{item.full}</span>
        </div>
      ))}
    </div>
  );
}

const categories = [
  { key: "all", label: "All" },
  { key: "nonveg", label: "Non-Veg" },
  { key: "veg", label: "Veg 🟢" },
  { key: "rice", label: "Rice" },
  { key: "breads", label: "Breads" },
  { key: "beverages", label: "Beverages" },
];

export default function MenuPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const sections = [
    { id: "bbq", category: "nonveg", data: menuData.bbqNonVeg, type: "halfFull" },
    { id: "nonveg-starters", category: "nonveg", data: menuData.nonVegStarters, type: "simple" },
    { id: "nonveg-main", category: "nonveg", data: menuData.nonVegMainCourse, type: "qhf" },
    { id: "tawa", category: "nonveg", data: menuData.tawaItems, type: "simple" },
    { id: "veg-starters", category: "veg", data: menuData.vegStarters, type: "simple" },
    { id: "veg-main", category: "veg", data: menuData.vegMainCourse, type: "halfFull" },
    { id: "biryani", category: "rice", data: menuData.biryanRice, type: "simple" },
    { id: "breads", category: "breads", data: menuData.breads, type: "simple" },
    { id: "beverages", category: "beverages", data: menuData.beverages, type: "simple" },
  ];

  const filtered =
    activeFilter === "all"
      ? sections
      : sections.filter((s) => s.category === activeFilter);

  return (
    <main className="min-h-screen bg-[#0D0D0D] overflow-x-hidden">
      <Navbar />

      {/* Header */}
      <div className="pt-28 pb-12 px-4 sm:px-6 text-center hero-gradient">
        <p className="text-[#FF6B00] text-xs tracking-widest uppercase font-semibold mb-3">
          ✦ Singh Chicken ✦
        </p>
        <h1
          className="text-5xl sm:text-7xl md:text-8xl text-[#FFF5E4] mb-4"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          OUR <span className="text-gradient-fire">MENU</span>
        </h1>
        <p className="text-[#FFF5E4]/50 text-sm sm:text-base max-w-md mx-auto mb-6">
          Fresh, hygienic, and delicious — every item made to order
        </p>
        <a
          href={`https://wa.me/${PHONE}?text=Hi%20Singh%20Chicken!%20I%27d%20like%20to%20place%20an%20order`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-full text-sm hover:bg-[#1fba58] transition-all duration-300 hover:scale-105"
        >
          📱 Order via WhatsApp
        </a>
      </div>

      {/* Filter Tabs */}
      <div className="sticky top-16 z-40 bg-[#0D0D0D]/90 backdrop-blur-md border-b border-[#1a1a1a] px-4 py-3">
        <div className="max-w-7xl mx-auto flex gap-2 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveFilter(cat.key)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeFilter === cat.key
                  ? "bg-[#FF6B00] text-white"
                  : "bg-[#161616] text-[#FFF5E4]/60 hover:text-[#FF6B00] border border-[#2A2A2A]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((section) => (
            <div
              key={section.id}
              className="card-gradient rounded-2xl p-5 sm:p-7 menu-item-card"
            >
              {/* Section Header */}
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl sm:text-3xl">{section.data.icon}</span>
                <div>
                  <h2
                    className="text-xl sm:text-2xl text-[#FFF5E4]"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {section.data.title}
                  </h2>
                  <div
                    className="h-0.5 w-12 rounded-full mt-1"
                    style={{ background: section.data.color }}
                  />
                </div>
              </div>

              {/* Items */}
              {section.type === "simple" && (
                <SimpleMenuCard
                  items={section.data.items as SimpleItem[]}
                  color={section.data.color}
                />
              )}
              {section.type === "halfFull" && (
                <HalfFullCard items={section.data.items as HalfFullItem[]} />
              )}
              {section.type === "qhf" && (
                <QHFCard items={section.data.items as QHFItem[]} />
              )}
            </div>
          ))}
        </div>

        {/* Bottom Order CTA */}
        <div className="mt-14 text-center p-8 sm:p-12 rounded-3xl border border-[#2A2A2A] bg-[#161616]">
          <p className="text-[#FFF5E4]/40 text-xs uppercase tracking-widest mb-3">Ready to eat?</p>
          <h3
            className="text-3xl sm:text-4xl text-[#FFF5E4] mb-6"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Place Your Order Now on{" "}
            <span className="text-gradient-amber">WhatsApp</span>
          </h3>
          <a
            href={`https://wa.me/${PHONE}?text=Hi%20Singh%20Chicken!%20I%27d%20like%20to%20order%20something%20from%20your%20menu%20%F0%9F%8D%97`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#FF6B00] hover:bg-[#e85e00] text-white font-bold px-8 py-4 rounded-full text-base sm:text-lg transition-all duration-300 hover:scale-105 amber-glow"
          >
            📱 Open WhatsApp & Order
          </a>
          <p className="text-[#FFF5E4]/30 text-xs mt-4">
            Call: +91 74990 15681 &nbsp;|&nbsp; Shop No. 4, Kanpur Nagar
          </p>
        </div>
      </div>

      <Footer />
      <WhatsAppFloat />

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </main>
  );
}
