import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-[#1a1a1a] px-4 sm:px-6 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">👑</span>
              <div>
                <div
                  className="text-2xl text-gradient-amber"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  Singh Chicken
                </div>
                <div className="text-[10px] text-[#FFB800]/50 tracking-widest">
                  TASTE THAT STAYS WITH YOU
                </div>
              </div>
            </div>
            <p className="text-[#FFF5E4]/40 text-sm leading-relaxed mb-5">
              Serving authentic tandoori, BBQ, biryani, and more with 100% fresh ingredients.
              Located in the heart of Kanpur Nagar.
            </p>
            <div className="flex gap-3">
              {["🌿 Fresh", "✨ Hygienic", "🍽️ Delicious"].map((b) => (
                <span
                  key={b}
                  className="text-xs bg-[#161616] border border-[#2A2A2A] px-3 py-1 rounded-full text-[#FFF5E4]/60"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#FFB800] font-bold text-sm tracking-widest uppercase mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Full Menu" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#FFF5E4]/50 hover:text-[#FF6B00] transition-colors duration-300 text-sm flex items-center gap-2"
                  >
                    <span className="text-[#FF6B00]/50">→</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#FFB800] font-bold text-sm tracking-widest uppercase mb-5">
              Find Us
            </h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <span className="text-xl mt-0.5">📍</span>
                <p className="text-[#FFF5E4]/60 text-sm leading-relaxed">
                  Shop No. 4, Opposite Rose Garden Gate,<br />
                  Chain Factory Chauraha,<br />
                  <span className="text-[#FFB800]">Kanpur Nagar</span>
                </p>
              </div>
              <div className="flex gap-3 items-center">
                <span className="text-xl">📞</span>
                <a
                  href="tel:+917499015681"
                  className="text-[#FFF5E4]/60 hover:text-[#FF6B00] text-sm transition-colors"
                >
                  +91 74990 15681
                </a>
              </div>
              <div className="flex gap-3 items-center">
                <span className="text-xl">💬</span>
                <a
                  href="https://wa.me/917499015681"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#25D366] hover:text-[#25D366]/80 text-sm transition-colors"
                >
                  Order on WhatsApp
                </a>
              </div>
            </div>

            {/* Order CTA */}
            <a
              href={`https://wa.me/917499015681?text=Hi%20Singh%20Chicken!%20I%27d%20like%20to%20place%20an%20order`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#e85e00] text-white font-bold px-5 py-2.5 rounded-full text-sm transition-all duration-300 hover:scale-105"
            >
              📱 Order Now
            </a>
          </div>
        </div>

        <div className="flame-divider mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF5E4]/30">
          <p>© 2025 Singh Chicken, Kanpur Nagar. All rights reserved.</p>
          <p>Made with 🔥 & love for great food</p>
        </div>
      </div>
    </footer>
  );
}
