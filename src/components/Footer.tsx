import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "hsl(218,86%,8%)" }} className="text-white/80">
      {/* Top gold strip */}
      <div className="h-1" style={{ background: "linear-gradient(90deg, hsl(var(--gold)), hsl(var(--gold-light)), hsl(var(--gold)))" }} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full border-2 border-gold flex items-center justify-center" style={{ background: "hsl(218,86%,15%)" }}>
                <span className="text-gold font-serif font-bold text-xl">SN</span>
              </div>
              <div>
                <span className="block font-serif text-white font-bold text-xl leading-tight">Silver Nest</span>
                <span className="block text-gold text-[10px] uppercase tracking-[0.3em]">Residency</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/60 mb-6">
              Experience the perfect blend of royal elegance and modern comfort at Silver Nest Residency — your home away from home.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { Icon: Facebook, href: "https://facebook.com/silvernestresidency" },
                { Icon: Instagram, href: "https://instagram.com/silvernestresidency" },
                { Icon: Twitter, href: "https://twitter.com/silvernest" },
                { Icon: Youtube, href: "https://youtube.com/@silvernest" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-gold/30 flex items-center justify-center text-gold/70 hover:bg-gold hover:text-navy-dark hover:border-gold transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-white text-lg font-semibold mb-5 pb-2 border-b border-gold/30">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Our Services", path: "/services" },
                { label: "Photo Gallery", path: "/gallery" },
                { label: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-sm text-white/60 hover:text-gold transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold/50 group-hover:bg-gold transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-white text-lg font-semibold mb-5 pb-2 border-b border-gold/30">
              Our Services
            </h4>
            <ul className="space-y-3">
              {["24/7 Reception", "Free WiFi", "Room Service", "Restaurant", "Laundry", "Conference Hall", "Travel Assistance", "Parking"].map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="text-sm text-white/60 hover:text-gold transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold/50 group-hover:bg-gold transition-colors" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-white text-lg font-semibold mb-5 pb-2 border-b border-gold/30">
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-white/60">
                <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
                <span>Silver Nest Residency, Main Road, Tamil Nadu, India</span>
              </li>
              <li>
                <a href="tel:7695967955" className="flex gap-3 text-sm text-white/60 hover:text-gold transition-colors">
                  <Phone size={16} className="text-gold shrink-0" />
                  <span>+91 7695967955</span>
                </a>
              </li>
              <li>
                <a href="mailto:madhanprivate@gmail.com" className="flex gap-3 text-sm text-white/60 hover:text-gold transition-colors">
                  <Mail size={16} className="text-gold shrink-0" />
                  <span>madhanprivate@gmail.com</span>
                </a>
              </li>
            </ul>

            <a
              href="https://wa.me/917695967955?text=Hello%2C%20I%20would%20like%20to%20book%20a%20stay%20at%20Silver%20Nest%20Residency."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-6 text-xs w-full justify-center"
            >
              Book Now
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-4 md:px-8 py-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {year} Silver Nest Residency. All rights reserved. Admin: Madhan</p>
          <p>Designed with ♦ for Royal Comfort</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
