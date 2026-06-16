"use client";
import { useState, useEffect, useRef } from "react";
import { heroItems } from "@/data/menu";

const PHONE = "917499015681";

function FlameParticle({ x, delay }: { x: number; delay: number }) {
  return (
    <div
      className="absolute bottom-0 pointer-events-none"
      style={{
        left: `${x}%`,
        animation: `particleRise ${1.5 + Math.random()}s ease-out ${delay}s infinite`,
        "--tx": `${(Math.random() - 0.5) * 30}px`,
      } as React.CSSProperties}
    >
      <div
        className="w-2 h-2 rounded-full"
        style={{
          background: Math.random() > 0.5 ? "#FF6B00" : "#FFB800",
          filter: "blur(1px)",
        }}
      />
    </div>
  );
}

export default function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startRotation = () => {
    intervalRef.current = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setActiveIdx((prev) => (prev + 1) % heroItems.length);
        setIsAnimating(false);
      }, 300);
    }, 2500);
  };

  useEffect(() => {
    startRotation();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const goTo = (idx: number) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsAnimating(true);
    setTimeout(() => {
      setActiveIdx(idx);
      setIsAnimating(false);
      startRotation();
    }, 300);
  };

  const particles = Array.from({ length: 12 }, (_, i) => ({
    x: 5 + (i / 12) * 90,
    delay: (i / 12) * 2,
  }));

  const active = heroItems[activeIdx];

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden hero-gradient">
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #FF6B00 0%, transparent 70%)" }}
        />
      </div>

      {/* Flame particles at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden">
        {particles.map((p, i) => (
          <FlameParticle key={i} x={p.x} delay={p.delay} />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 w-full max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#FF6B00]/10 border border-[#FF6B00]/30 text-[#FFB800] px-4 py-1.5 rounded-full text-xs sm:text-sm tracking-widest uppercase mb-6 font-medium">
          <span>👑</span> Kanpur&apos;s Finest Non-Veg
        </div>

        {/* Brand name */}
        <h1
          className="text-6xl sm:text-8xl md:text-[120px] leading-none mb-2 tracking-tight"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          <span className="text-gradient-fire">SINGH</span>
          <br />
          <span className="text-[#FFF5E4]">CHICKEN</span>
        </h1>

        {/* Tagline */}
        <p className="text-[#FFB800]/80 italic text-lg sm:text-xl mb-10 tracking-wide">
          ~ Taste That Stays With You ~
        </p>

        {/* Rotating Dish Card */}
        <div className="relative mx-auto mb-8 w-full max-w-xs sm:max-w-sm">
          {/* Outer glow ring */}
          <div
            className="absolute inset-0 rounded-2xl transition-all duration-500"
            style={{ boxShadow: "0 0 60px rgba(255, 107, 0, 0.3)" }}
          />

          <div
            className="relative bg-[#161616] border border-[#2A2A2A] rounded-2xl p-8 sm:p-10 transition-all duration-300 overflow-hidden"
            style={{ transform: isAnimating ? "scale(0.95)" : "scale(1)", opacity: isAnimating ? 0 : 1 }}
          >
            {/* Spinning ring behind emoji */}
            <div className="relative flex items-center justify-center mb-4">
              <div
                className="absolute w-24 h-24 rounded-full border-2 border-dashed border-[#FF6B00]/30 animate-spin-slow"
              />
              <div
                className="absolute w-32 h-32 rounded-full border border-[#FFB800]/10 animate-spin-slow"
                style={{ animationDirection: "reverse" }}
              />
              <span className="relative text-7xl sm:text-8xl drop-shadow-2xl animate-float">
                {active.emoji}
              </span>
            </div>

            <h2
              className="text-2xl sm:text-3xl text-[#FFF5E4] font-bold mb-1"
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}
            >
              {active.name}
            </h2>
            <p className="text-[#FF6B00] text-sm font-medium tracking-widest uppercase">
              {active.tagline}
            </p>

            {/* Corner flames */}
            <div className="absolute -top-2 -right-2 text-2xl opacity-60 animate-flame">🔥</div>
            <div className="absolute -bottom-2 -left-2 text-2xl opacity-40 animate-flame" style={{ animationDelay: "1s" }}>🔥</div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mb-10">
          {heroItems.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === activeIdx ? "w-8 bg-[#FF6B00]" : "w-2 bg-[#2A2A2A]"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`https://wa.me/${PHONE}?text=Hi%20Singh%20Chicken!%20I%27d%20like%20to%20order%20%F0%9F%8D%97`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#e85e00] text-white font-bold px-8 py-4 rounded-full text-base sm:text-lg transition-all duration-300 hover:scale-105 amber-glow"
          >
            <span>📱</span> Order on WhatsApp
          </a>
          <a
            href="/menu"
            className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-[#FF6B00] text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white font-bold px-8 py-4 rounded-full text-base sm:text-lg transition-all duration-300 hover:scale-105"
          >
            <span>📋</span> View Full Menu
          </a>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          {["🌿 100% Fresh", "✨ Hygienic", "🏆 Best Quality"].map((badge) => (
            <div
              key={badge}
              className="flex items-center gap-1.5 bg-[#1a1a1a] border border-[#2A2A2A] px-4 py-2 rounded-full text-xs sm:text-sm text-[#FFF5E4]/70 font-medium"
            >
              {badge}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-xs text-[#FFF5E4]/50 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#FF6B00] to-transparent animate-pulse" />
      </div>
    </section>
  );
}
