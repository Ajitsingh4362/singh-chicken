import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0D0D0D] overflow-x-hidden">
      <Navbar />

      {/* Header */}
      <div className="pt-28 pb-12 px-4 sm:px-6 text-center hero-gradient">
        <p className="text-[#FF6B00] text-xs tracking-widest uppercase font-semibold mb-3">
          ✦ Get in Touch ✦
        </p>
        <h1
          className="text-5xl sm:text-7xl text-[#FFF5E4] mb-4"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          CONTACT <span className="text-gradient-fire">US</span>
        </h1>
        <p className="text-[#FFF5E4]/50 text-sm sm:text-base max-w-md mx-auto">
          Order on WhatsApp, call us, or visit us at our shop in Kanpur Nagar
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* WhatsApp Order */}
          <div className="card-gradient rounded-3xl p-8 sm:p-10 text-center menu-item-card">
            <div className="w-16 h-16 bg-[#25D366]/10 border border-[#25D366]/20 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-[#25D366]">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            </div>
            <h3
              className="text-2xl sm:text-3xl text-[#FFF5E4] mb-2"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              ORDER ON WHATSAPP
            </h3>
            <p className="text-[#FFF5E4]/50 text-sm mb-6">
              Fastest way to order. Just tap and we&apos;ll confirm your order right away.
            </p>
            <a
              href="https://wa.me/917499015681?text=Hi%20Singh%20Chicken!%20I%27d%20like%20to%20place%20an%20order%20%F0%9F%8D%97"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fba58] text-white font-bold px-7 py-3 rounded-full transition-all duration-300 hover:scale-105 text-sm sm:text-base"
            >
              Open WhatsApp Chat
            </a>
            <p className="text-[#FFF5E4]/30 text-xs mt-4">+91 74990 15681</p>
          </div>

          {/* Call */}
          <div className="card-gradient rounded-3xl p-8 sm:p-10 text-center menu-item-card">
            <div className="w-16 h-16 bg-[#FF6B00]/10 border border-[#FF6B00]/20 rounded-2xl flex items-center justify-center mx-auto mb-5 text-3xl">
              📞
            </div>
            <h3
              className="text-2xl sm:text-3xl text-[#FFF5E4] mb-2"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              CALL TO ORDER
            </h3>
            <p className="text-[#FFF5E4]/50 text-sm mb-6">
              Prefer speaking directly? Call us and we&apos;ll take your order over the phone.
            </p>
            <a
              href="tel:+917499015681"
              className="inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#e85e00] text-white font-bold px-7 py-3 rounded-full transition-all duration-300 hover:scale-105 text-sm sm:text-base amber-glow"
            >
              📞 +91 74990 15681
            </a>
            <p className="text-[#FFF5E4]/30 text-xs mt-4">Available daily for orders</p>
          </div>
        </div>

        {/* Location */}
        <div className="card-gradient rounded-3xl p-8 sm:p-10 mb-10">
          <div className="flex flex-col sm:flex-row gap-8 items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 bg-[#FF6B00]/10 border border-[#FF6B00]/20 rounded-xl flex items-center justify-center text-2xl">
                  📍
                </div>
                <h3
                  className="text-2xl sm:text-3xl text-[#FFF5E4]"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  FIND US
                </h3>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-[#FFB800] text-xs font-bold uppercase tracking-widest mb-1">Address</p>
                  <p className="text-[#FFF5E4]/70 text-sm sm:text-base leading-relaxed">
                    Shop No. 4, Opposite Rose Garden Gate,<br />
                    Chain Factory Chauraha,<br />
                    <span className="text-[#FFB800] font-semibold">Kanpur Nagar</span>
                  </p>
                </div>
                <div>
                  <p className="text-[#FFB800] text-xs font-bold uppercase tracking-widest mb-1">Phone</p>
                  <a href="tel:+917499015681" className="text-[#FFF5E4]/70 hover:text-[#FF6B00] transition-colors text-sm">
                    +91 74990 15681
                  </a>
                </div>
                <div>
                  <p className="text-[#FFB800] text-xs font-bold uppercase tracking-widest mb-1">WhatsApp</p>
                  <a
                    href="https://wa.me/917499015681"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25D366] hover:text-[#1fba58] transition-colors text-sm"
                  >
                    +91 74990 15681 (Tap to chat)
                  </a>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Chain+Factory+Chauraha+Kanpur+Nagar"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 bg-[#161616] border border-[#2A2A2A] hover:border-[#FF6B00] text-[#FFF5E4]/70 hover:text-[#FF6B00] px-5 py-2.5 rounded-full text-sm transition-all duration-300"
              >
                🗺️ Open in Google Maps
              </a>
            </div>

            {/* Map embed placeholder */}
            <div className="w-full sm:w-72 h-48 bg-[#0D0D0D] rounded-2xl border border-[#2A2A2A] overflow-hidden flex items-center justify-center shrink-0">
              <div className="text-center">
                <div className="text-4xl mb-2">🗺️</div>
                <p className="text-[#FFF5E4]/30 text-xs">Chain Factory Chauraha</p>
                <p className="text-[#FF6B00] text-xs">Kanpur Nagar</p>
                <a
                  href="https://maps.google.com/?q=Chain+Factory+Chauraha+Kanpur+Nagar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-xs text-[#FFB800] underline"
                >
                  View on Maps →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { icon: "🌿", title: "Fresh Daily" },
            { icon: "✨", title: "Hygienic" },
            { icon: "🍽️", title: "Delicious" },
          ].map((b) => (
            <div
              key={b.title}
              className="card-gradient rounded-2xl p-5 sm:p-6 text-center border border-[#2A2A2A]"
            >
              <div className="text-3xl sm:text-4xl mb-2">{b.icon}</div>
              <div className="text-[#FFF5E4]/60 text-xs sm:text-sm font-semibold">{b.title}</div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
