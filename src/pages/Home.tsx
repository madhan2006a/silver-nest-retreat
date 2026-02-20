import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Phone, Star, Award, Users, Clock } from "lucide-react";
import heroRoom from "@/assets/hero-room.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import exterior from "@/assets/exterior.jpg";
import dining from "@/assets/dining.jpg";

const useReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); }
      }),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};

const Home = () => {
  useReveal();
  const [heroLoaded, setHeroLoaded] = useState(false);

  return (
    <main>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img
          src={heroRoom}
          alt="Silver Nest Residency grand lobby"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${heroLoaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setHeroLoaded(true)}
        />
        <div className="hero-overlay absolute inset-0" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto animate-fade-in">
          {/* Gold ornament */}
          <p className="text-gold text-xs uppercase tracking-[0.4em] font-medium mb-6 delay-100 animate-fade-up">
            ✦ &nbsp; Welcome to &nbsp; ✦
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-6 animate-fade-up delay-200">
            Silver Nest<br />
            <span className="text-gold italic">Residency</span>
          </h1>
          <div className="flex items-center justify-center gap-4 mb-6 animate-fade-up delay-300">
            <div className="h-px flex-1 max-w-20 bg-gold/60" />
            <p className="font-display text-white/80 italic text-xl md:text-2xl">
              Experience Royal Comfort
            </p>
            <div className="h-px flex-1 max-w-20 bg-gold/60" />
          </div>
          <p className="text-white/70 text-base md:text-lg mb-10 max-w-2xl mx-auto animate-fade-up delay-400 leading-relaxed">
            Discover unparalleled luxury in our 24 premium rooms, where classic elegance meets modern sophistication. Your royal retreat awaits.
          </p>
          <div className="flex flex-wrap gap-4 justify-center animate-fade-up delay-500">
            <a
              href="https://wa.me/917695967955?text=Hello%2C%20I%20would%20like%20to%20book%20a%20stay%20at%20Silver%20Nest%20Residency."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              Book Now
            </a>
            <a
              href="https://wa.me/917695967955?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-gold"
            >
              <Phone size={16} />
              WhatsApp Now
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#highlights"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold/70 animate-bounce"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <ChevronDown size={20} />
        </a>
      </section>

      {/* ── HIGHLIGHTS ── */}
      <section id="highlights" className="py-16 px-4 md:px-8 lg:px-16" style={{ background: "hsl(218,86%,12%)" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-px bg-gold/10">
          {[
            { icon: Star, value: "24", label: "Luxury Rooms" },
            { icon: Users, value: "10+", label: "Expert Staff" },
            { icon: Award, value: "5+", label: "Years of Excellence" },
            { icon: Clock, value: "24/7", label: "Guest Services" },
          ].map(({ icon: Icon, value, label }, i) => (
            <div key={i} className="flex flex-col items-center gap-3 py-10 px-6 text-center" style={{ background: "hsl(218,86%,12%)" }}>
              <Icon size={28} className="text-gold" />
              <span className="font-serif text-4xl font-bold text-white">{value}</span>
              <span className="text-white/50 text-sm uppercase tracking-wider">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── WELCOME ── */}
      <section className="section-pad max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="reveal">
            <p className="text-gold text-xs uppercase tracking-[0.4em] font-medium mb-3">About Us</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy leading-tight mb-4">
              A Legacy of<br />
              <span className="italic text-gold">Royal Hospitality</span>
            </h2>
            <div className="gold-divider justify-start mb-6">
              <span className="text-gold text-sm">✦</span>
            </div>
            <p className="text-foreground/70 leading-relaxed mb-4">
              Silver Nest Residency has been a landmark of luxury and warmth for over 5 years. Nestled in a premium 3-floor building, we offer 24 meticulously designed rooms combining royal aesthetics with every modern convenience.
            </p>
            <p className="text-foreground/70 leading-relaxed mb-8">
              From our crystal-lit reception to our plush king-size suites, every corner of Silver Nest reflects our commitment to excellence and your comfort.
            </p>
            <Link to="/about" className="btn-navy">
              Discover Our Story
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 reveal delay-200">
            <img src={roomDeluxe} alt="Deluxe room" className="rounded-sm w-full h-56 object-cover shadow-xl" />
            <img src={exterior} alt="Hotel exterior" className="rounded-sm w-full h-56 object-cover shadow-xl mt-8" />
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE STRIP ── */}
      <section className="py-20 px-4 md:px-8 lg:px-16 navy-gradient text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4 reveal">Our Promise</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 reveal">
            Where Every Stay Tells<br />
            <span className="text-gold italic">a Royal Story</span>
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto mb-10 reveal delay-200">
            From the moment you arrive, our dedicated team ensures that every detail of your stay exceeds your expectations. Luxury is not just a word here — it's a way of life.
          </p>
          <div className="flex flex-wrap gap-4 justify-center reveal delay-300">
            <Link to="/services" className="btn-gold">View Our Services</Link>
            <Link to="/gallery" className="btn-ghost-gold">See Gallery</Link>
          </div>
        </div>
      </section>

      {/* ── ROOM PREVIEW ── */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 reveal">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-3">Our Rooms</p>
            <h2 className="section-title">Premium Accommodations</h2>
            <p className="section-subtitle">Comfort crafted for royalty</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { img: roomDeluxe, title: "Deluxe Room", desc: "King-size bed, AC, LED TV, modern bath & work desk", price: "₹2,500/night" },
              { img: exterior, title: "Executive Suite", desc: "Spacious suite with city view, premium amenities & lounge area", price: "₹4,500/night" },
              { img: dining, title: "Dining Experience", desc: "In-room dining & fine restaurant service, breakfast included", price: "Complimentary" },
            ].map(({ img, title, desc, price }, i) => (
              <div key={i} className={`group reveal delay-${(i + 1) * 100} overflow-hidden shadow-lg border border-border hover:border-gold transition-all duration-400`}>
                <div className="overflow-hidden h-56">
                  <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-navy mb-2">{title}</h3>
                  <p className="text-foreground/60 text-sm mb-4 leading-relaxed">{desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-gold font-semibold text-sm">{price}</span>
                    <a
                      href="https://wa.me/917695967955?text=Hello%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Silver%20Nest%20Residency."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy text-xs uppercase tracking-wider font-semibold hover:text-gold transition-colors"
                    >
                      Book →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL ── */}
      <section className="py-20 px-4 md:px-8 lg:px-16" style={{ background: "hsl(45,30%,93%)" }}>
        <div className="max-w-4xl mx-auto text-center reveal">
          <p className="text-gold text-xs uppercase tracking-[0.4em] mb-6">Guest Reviews</p>
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="hsl(46,68%,47%)" className="text-gold" />)}
          </div>
          <blockquote className="font-display text-2xl md:text-3xl italic text-navy leading-relaxed mb-6">
            "Silver Nest Residency redefined luxury for us. The royal ambiance, impeccable service, and pristine rooms made our stay truly unforgettable."
          </blockquote>
          <p className="text-foreground/50 text-sm uppercase tracking-widest">— Verified Guest Review</p>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-4 md:px-8 lg:px-16 relative overflow-hidden" style={{ background: "hsl(218,86%,31%)" }}>
        <div className="absolute inset-0 opacity-5">
          <img src={dining} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center reveal">
          <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Reserve Your Stay</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
            Ready for Your<br /><span className="text-gold italic">Royal Experience?</span>
          </h2>
          <p className="text-white/70 mb-10">
            Call us directly or send an enquiry — our team is available 24/7 to assist you.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://wa.me/917695967955?text=Hello%2C%20I%20am%20ready%20for%20a%20royal%20experience%20at%20Silver%20Nest%20Residency."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              <Phone size={16} /> WhatsApp: 7695967955
            </a>
            <Link to="/contact" className="btn-ghost-gold">
              Send Enquiry
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
