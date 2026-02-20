import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const navBg = scrolled || !isHome
    ? "bg-navy-dark shadow-lg"
    : "bg-transparent";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${navBg}`}>
      {/* Top bar */}
      <div className={`border-b transition-all duration-400 ${scrolled || !isHome ? "border-gold/20 py-1.5" : "border-white/10 py-2"} px-4 md:px-8 lg:px-16`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a
            href="https://wa.me/917695967955?text=Hello%2C%20I%20would%20like%20to%20book%20a%20stay%20at%20Silver%20Nest%20Residency."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gold text-sm font-medium hover:text-gold-light transition-colors"
          >
            <Phone size={14} className="shrink-0" />
            <span>📞 7695967955</span>
          </a>
          <p className="text-white/50 text-xs hidden md:block italic font-display">
            Experience Royal Comfort — 24/7
          </p>
        </div>
      </div>

      {/* Main nav */}
      <nav className="px-4 md:px-8 lg:px-16 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-full border-2 border-gold flex items-center justify-center transition-all group-hover:shadow-[0_0_15px_hsl(46,68%,47%,0.5)]" style={{ background: "hsl(218,86%,15%)" }}>
              <span className="text-gold font-serif font-bold text-lg leading-none">SN</span>
            </div>
            <div>
              <span className="block font-serif text-white font-bold text-lg leading-tight tracking-wide">
                Silver Nest
              </span>
              <span className="block text-gold text-[10px] uppercase tracking-[0.3em] font-medium">
                Residency
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className={`text-sm uppercase tracking-widest font-medium transition-colors relative pb-1
                      ${active ? "text-gold" : "text-white/80 hover:text-gold"}
                    `}
                  >
                    {link.label}
                    <span className={`absolute bottom-0 left-0 h-px bg-gold transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"}`} />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Book now CTA */}
          <a
            href="https://wa.me/917695967955?text=Hello%2C%20I%20would%20like%20to%20book%20a%20stay%20at%20Silver%20Nest%20Residency."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex btn-gold text-xs"
          >
            Book Now
          </a>

          {/* Hamburger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-400 overflow-hidden ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
        style={{ background: "hsl(218,86%,10%)" }}
      >
        <ul className="flex flex-col px-6 py-4 gap-4 border-t border-gold/20">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                to={link.path}
                className={`block py-2 text-sm uppercase tracking-widest font-medium transition-colors border-b border-white/5 ${location.pathname === link.path ? "text-gold" : "text-white/80 hover:text-gold"
                  }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="https://wa.me/917695967955?text=Hello%2C%20I%20would%20like%20to%20book%20a%20stay%20at%20Silver%20Nest%20Residency."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full justify-center mt-2"
            >
              Book Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
