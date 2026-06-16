import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import OrderBanner from "@/components/OrderBanner";

const values = [
  { icon: "🌿", title: "100% Fresh", desc: "We source only the freshest ingredients daily. No freezing, no compromise." },
  { icon: "🧼", title: "Hygienic Kitchen", desc: "Our kitchen follows strict hygiene standards so you eat with confidence." },
  { icon: "🔥", title: "Traditional Cooking", desc: "Real tandoor clay ovens. Real charcoal smoke. Real authentic flavors." },
  { icon: "❤️", title: "Made with Passion", desc: "Every dish is crafted with care — because we believe great food changes your day." },
];

const journey = [
  { year: "Day 1", title: "The Beginning", desc: "Singh Chicken opened its doors at Chain Factory Chauraha with a simple mission: serve great food at honest prices." },
  { year: "Growth", title: "The Reputation", desc: "Word spread fast. Our tandoori and biryani became the talk of Kanpur Nagar." },
  { year: "Today", title: "Serving Thousands", desc: "Now serving hundreds of happy customers every day — with 50+ menu items and counting." },
  { year: "Future", title: "Always Improving", desc: "We keep adding new dishes while staying true to our authentic roots." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0D0D0D] overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <div className="pt-28 pb-16 px-4 sm:px-6 text-center hero-gradient">
        <p className="text-[#FF6B00] text-xs tracking-widest uppercase font-semibold mb-3">
          ✦ Our Story ✦
        </p>
        <h1
          className="text-5xl sm:text-7xl md:text-8xl text-[#FFF5E4] mb-4"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          ABOUT <span className="text-gradient-fire">US</span>
        </h1>
        <p className="text-[#FFF5E4]/50 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
          Singh Chicken started with a simple dream: to bring authentic North Indian non-veg cuisine
          to the heart of Kanpur Nagar — fresh, hygienic, and unforgettable.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        {/* Brand story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20 items-center">
          <div>
            <h2
              className="text-4xl sm:text-5xl text-[#FFF5E4] mb-6 leading-tight"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              THE <span className="text-gradient-amber">SINGH</span>
              <br />CHICKEN STORY
            </h2>
            <div className="space-y-4 text-[#FFF5E4]/60 text-sm sm:text-base leading-relaxed">
              <p>
                Nestled at Shop No. 4, opposite Rose Garden Gate at Chain Factory Chauraha in Kanpur
                Nagar, Singh Chicken has become a landmark for anyone who craves real, authentic
                non-veg food.
              </p>
              <p>
                We cook every single dish fresh to order. Our tandoori items are prepared in a
                traditional clay oven, giving that unmistakable smoky, charred flavor that you simply
                can&apos;t replicate with modern equipment.
              </p>
              <p>
                From our signature Butter Chicken to our aromatic Chicken Biryani and crispy
                Chicken Lollipop — every item on our menu is a labor of love.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Fresh Ingredients", "No Preservatives", "Authentic Spices", "Daily Prepared"].map((tag) => (
                <span
                  key={tag}
                  className="bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-xs px-3 py-1.5 rounded-full font-medium"
                >
                  ✓ {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="card-gradient rounded-3xl p-10 text-center relative overflow-hidden">
              <div className="absolute top-4 right-4 text-3xl opacity-30 animate-flame">🔥</div>
              <div className="absolute bottom-4 left-4 text-3xl opacity-30 animate-flame" style={{ animationDelay: "1s" }}>🔥</div>
              <div className="text-8xl mb-4 animate-float">👑</div>
              <div
                className="text-5xl text-gradient-amber mb-2"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                SINGH CHICKEN
              </div>
              <div className="text-[#FFB800]/60 italic text-sm mb-6">
                ~ Taste That Stays With You ~
              </div>
              <div className="grid grid-cols-3 gap-4 mt-4">
                {[
                  { v: "50+", l: "Items" },
                  { v: "🌿", l: "Fresh" },
                  { v: "❤️", l: "Made with Love" },
                ].map((s) => (
                  <div key={s.l} className="bg-[#0D0D0D] rounded-xl p-3 border border-[#2A2A2A]">
                    <div className="text-xl sm:text-2xl font-bold text-[#FFB800]">{s.v}</div>
                    <div className="text-[#FFF5E4]/40 text-xs mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2
              className="text-4xl sm:text-5xl text-[#FFF5E4]"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              WHAT WE <span className="text-gradient-amber">STAND FOR</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((v) => (
              <div key={v.title} className="menu-item-card card-gradient rounded-2xl p-6 sm:p-8 flex gap-5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#FF6B00]/10 border border-[#FF6B00]/20 rounded-xl flex items-center justify-center text-2xl shrink-0">
                  {v.icon}
                </div>
                <div>
                  <h3 className="text-[#FFF5E4] font-bold text-base sm:text-lg mb-2">{v.title}</h3>
                  <p className="text-[#FFF5E4]/50 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Journey timeline */}
        <div>
          <div className="text-center mb-12">
            <h2
              className="text-4xl sm:text-5xl text-[#FFF5E4]"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              OUR <span className="text-gradient-fire">JOURNEY</span>
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#FF6B00] via-[#FFB800] to-transparent" />
            <div className="space-y-8">
              {journey.map((j, i) => (
                <div
                  key={j.year}
                  className={`flex gap-6 sm:gap-10 ${i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"} items-start sm:items-center`}
                >
                  <div className={`${i % 2 === 0 ? "sm:text-right sm:flex-1" : "sm:flex-1"} pl-10 sm:pl-0`}>
                    <div className="card-gradient rounded-2xl p-5 sm:p-6 menu-item-card">
                      <div
                        className="text-[#FF6B00] text-sm font-bold tracking-widest uppercase mb-2"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {j.year}
                      </div>
                      <h3 className="text-[#FFF5E4] font-bold text-base sm:text-lg mb-2">{j.title}</h3>
                      <p className="text-[#FFF5E4]/50 text-sm leading-relaxed">{j.desc}</p>
                    </div>
                  </div>
                  <div className="absolute left-4 sm:static sm:flex-none flex items-center justify-center">
                    <div className="w-3 h-3 bg-[#FF6B00] rounded-full border-2 border-[#FFB800] shadow-lg" style={{ boxShadow: "0 0 10px rgba(255,107,0,0.6)" }} />
                  </div>
                  <div className="hidden sm:block sm:flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <OrderBanner />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
