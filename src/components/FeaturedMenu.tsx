"use client";
import Link from "next/link";

const featured = [
  { emoji: "🍗", name: "Tandoori Chicken", desc: "Smoky, marinated, cooked in clay oven", price: "₹280 – ₹420", tag: "BBQ" },
  { emoji: "🍛", name: "Butter Chicken", desc: "Rich creamy tomato gravy — boneless or with bone", price: "₹260 – ₹670", tag: "Main" },
  { emoji: "🍚", name: "Chicken Biryani", desc: "Fragrant basmati with leg & thigh pieces", price: "₹180", tag: "Rice" },
  { emoji: "🥩", name: "Seekh Kabab", desc: "Spiced minced chicken on skewer", price: "₹160", tag: "Starter" },
  { emoji: "🫕", name: "Kadhai Chicken", desc: "Wok-tossed with bold spices", price: "₹240 – ₹670", tag: "Main" },
  { emoji: "🫓", name: "Garlic Naan", desc: "Soft leavened bread with garlic butter", price: "₹50", tag: "Bread" },
];

export default function FeaturedMenu() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-[#FF6B00] text-xs tracking-widest uppercase font-semibold mb-3">
            ✦ Our Specialties ✦
          </p>
          <h2
            className="text-5xl sm:text-6xl md:text-7xl text-[#FFF5E4] mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            SIGNATURE <span className="text-gradient-amber">DISHES</span>
          </h2>
          <div className="flame-divider max-w-xs mx-auto" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((item) => (
            <div
              key={item.name}
              className="menu-item-card card-gradient rounded-2xl p-6 group cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <span className="text-4xl sm:text-5xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  {item.emoji}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="text-[#FFF5E4] font-bold text-base sm:text-lg leading-tight">
                      {item.name}
                    </h3>
                    <span className="shrink-0 bg-[#FF6B00]/10 text-[#FF6B00] text-[10px] px-2 py-0.5 rounded-full font-medium tracking-wide border border-[#FF6B00]/20">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-[#FFF5E4]/50 text-xs sm:text-sm leading-relaxed mb-3">
                    {item.desc}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#FFB800] font-bold text-sm sm:text-base">{item.price}</span>
                    <a
                      href={`https://wa.me/917499015681?text=Hi! I'd like to order ${item.name} 🍗`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] px-3 py-1 rounded-full hover:bg-[#25D366] hover:text-white transition-all duration-300"
                    >
                      Order →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-flex items-center gap-3 bg-[#161616] border border-[#2A2A2A] hover:border-[#FF6B00] text-[#FFF5E4] hover:text-[#FF6B00] px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 text-sm sm:text-base"
          >
            View Complete Menu
            <span className="text-[#FF6B00]">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
