"use client";

const stats = [
  { value: "100%", label: "Fresh Ingredients", icon: "🌿" },
  { value: "10+", label: "Years of Taste", icon: "👑" },
  { value: "50+", label: "Menu Items", icon: "📋" },
  { value: "24/7", label: "WhatsApp Orders", icon: "📱" },
];

const reasons = [
  {
    icon: "🔥",
    title: "Real Tandoor Cooking",
    desc: "Every item cooked in traditional clay oven for authentic smoky flavor",
  },
  {
    icon: "🧼",
    title: "Hygienic Kitchen",
    desc: "100% fresh ingredients, clean preparation, zero compromise on quality",
  },
  {
    icon: "🚀",
    title: "Quick Order via WhatsApp",
    desc: "Just message us your order — no app download, no hassle",
  },
  {
    icon: "💰",
    title: "Best Value in Kanpur",
    desc: "Premium taste at honest prices — Quarter, Half & Full options",
  },
];

export default function WhyUs() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0D0D0D]" />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, #FF6B00 0, #FF6B00 1px, transparent 0, transparent 50%)`,
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {stats.map((s) => (
            <div
              key={s.label}
              className="card-gradient rounded-2xl p-6 sm:p-8 text-center group hover:border-[#FF6B00]/50 border border-[#2A2A2A] transition-all duration-300"
            >
              <div className="text-3xl sm:text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {s.icon}
              </div>
              <div
                className="text-3xl sm:text-4xl font-bold text-gradient-amber mb-1"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {s.value}
              </div>
              <div className="text-[#FFF5E4]/50 text-xs sm:text-sm font-medium">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Why Us */}
        <div className="text-center mb-14">
          <p className="text-[#FF6B00] text-xs tracking-widest uppercase font-semibold mb-3">
            ✦ Why Singh Chicken ✦
          </p>
          <h2
            className="text-5xl sm:text-6xl text-[#FFF5E4]"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            THE <span className="text-gradient-fire">SINGH</span> DIFFERENCE
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="menu-item-card card-gradient rounded-2xl p-6 sm:p-8 flex gap-5 items-start"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#FF6B00]/10 border border-[#FF6B00]/20 rounded-xl flex items-center justify-center text-2xl sm:text-3xl shrink-0">
                {r.icon}
              </div>
              <div>
                <h3 className="text-[#FFF5E4] font-bold text-base sm:text-lg mb-2">{r.title}</h3>
                <p className="text-[#FFF5E4]/50 text-sm leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
