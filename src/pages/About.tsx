import { useEffect, useRef, useState } from "react";
import {
  Building2, Wifi, Shield, Zap, Car, Bed, Monitor, Thermometer,
  Star, Users, Award, CheckCircle
} from "lucide-react";
import exterior from "@/assets/exterior.jpg";
import reception from "@/assets/reception.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import suite from "@/assets/suite.jpg";

const useReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};

const useCounter = (target: number, duration = 2000) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          setCount(Math.floor(current));
          if (current >= target) clearInterval(timer);
        }, 16);
      }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
};

const CounterCard = ({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) => {
  const { count, ref } = useCounter(value);
  return (
    <div ref={ref} className="counter-card reveal text-center">
      <div className="font-serif text-5xl font-bold text-navy mb-2">
        {count}<span className="text-gold">{suffix}</span>
      </div>
      <p className="text-foreground/60 text-sm uppercase tracking-wider">{label}</p>
    </div>
  );
};

const About = () => {
  useReveal();

  return (
    <main className="pt-24">
      {/* Page hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img src={exterior} alt="Silver Nest exterior" className="w-full h-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-gold text-xs uppercase tracking-[0.4em] mb-3">Our Story</p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white">About Us</h1>
          <div className="flex items-center gap-4 mt-4">
            <div className="h-px w-16 bg-gold/60" />
            <p className="font-display text-white/70 italic text-lg">Excellence in Hospitality Since 2019</p>
            <div className="h-px w-16 bg-gold/60" />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="reveal">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-3">Who We Are</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-4 leading-tight">
              Silver Nest —<br /><span className="italic text-gold">Where Royalty Lives</span>
            </h2>
            <div className="h-px w-16 bg-gold mb-6" />
            <p className="text-foreground/70 leading-relaxed mb-4">
              Silver Nest Residency stands as a premium 3-floor establishment, thoughtfully designed to offer an extraordinary blend of classic luxury and modern convenience. With 24 beautifully appointed rooms ranging from Deluxe rooms to Executive Suites, every space is a testament to our dedication to guest satisfaction.
            </p>
            <p className="text-foreground/70 leading-relaxed mb-4">
              Managed by our expert team under the leadership of Admin Madhan, our residency has served hundreds of discerning guests since 2019. We believe every guest deserves a royal experience, and that belief drives everything we do.
            </p>
            <ul className="space-y-3 mt-6">
              {[
                "3-floor premium building with modern architecture",
                "24 Luxury Rooms — Deluxe & Executive Suites",
                "Strategic location with easy access to key areas",
                "Over 5 years of hospitality excellence",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-foreground/70 text-sm">
                  <CheckCircle size={16} className="text-gold mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4 reveal delay-200">
            <img src={reception} alt="Reception" className="rounded-sm w-full h-64 object-cover shadow-xl" />
            <img src={roomDeluxe} alt="Deluxe Room" className="rounded-sm w-full h-64 object-cover shadow-xl mt-10" />
          </div>
        </div>
      </section>

      {/* Counters */}
      <section className="py-16 px-4 md:px-8 lg:px-16" style={{background:"hsl(45,30%,93%)"}}>
        <div className="max-w-7xl mx-auto">
          <p className="text-gold text-xs uppercase tracking-[0.4em] text-center mb-10 reveal">By The Numbers</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <CounterCard value={24} label="Luxury Rooms" />
            <CounterCard value={10} suffix="+" label="Expert Staff" />
            <CounterCard value={5} suffix="+" label="Years Experience" />
            <CounterCard value={500} suffix="+" label="Happy Guests" />
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 reveal">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-3">Infrastructure</p>
            <h2 className="section-title">World-Class Facilities</h2>
            <p className="section-subtitle">Built to impress, designed to comfort</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { Icon: Building2, title: "3-Floor Premium Building", desc: "Grand architecture with modern elevator & stunning interiors" },
              { Icon: Shield, title: "24/7 Security & CCTV", desc: "Comprehensive surveillance for your complete peace of mind" },
              { Icon: Zap, title: "100% Power Backup", desc: "Uninterrupted electricity with generator backup at all times" },
              { Icon: Wifi, title: "High-Speed WiFi", desc: "Complimentary ultra-fast Wi-Fi across the entire property" },
              { Icon: Car, title: "Parking Facility", desc: "Spacious, secured parking for all guests and visitors" },
              { Icon: Bed, title: "24 Luxury Rooms", desc: "Meticulously designed rooms with premium furnishings" },
              { Icon: Monitor, title: "LED TV & Entertainment", desc: "Smart LED TVs with premium channels in every room" },
              { Icon: Thermometer, title: "Full Air Conditioning", desc: "Climate control in every room for year-round comfort" },
            ].map(({ Icon, title, desc }, i) => (
              <div key={i} className={`service-card reveal delay-${((i % 4) + 1) * 100}`}>
                <div className="w-14 h-14 rounded-full border border-gold/30 flex items-center justify-center mx-auto mb-5" style={{background:"hsl(218,86%,8%)"}}>
                  <Icon size={22} className="text-gold" />
                </div>
                <h3 className="font-serif text-base font-semibold text-navy mb-2">{title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Room Features */}
      <section className="py-20 px-4 md:px-8 lg:px-16 navy-gradient text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 reveal">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-3">Accommodations</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Our Room Features</h2>
            <p className="font-display text-white/60 italic text-xl">Every room, a royal retreat</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="grid grid-cols-2 gap-4 reveal">
              <img src={roomDeluxe} alt="Deluxe room" className="rounded-sm w-full h-52 object-cover" />
              <img src={suite} alt="Executive suite" className="rounded-sm w-full h-52 object-cover mt-6" />
            </div>
            <div className="reveal delay-200">
              <h3 className="font-serif text-2xl font-bold mb-6 text-gold">In Every Room</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Fully air-conditioned",
                  "King-size premium beds",
                  "32\" LED Smart TV",
                  "Ergonomic work desk",
                  "Attached modern bathroom",
                  "24-hour room service",
                  "Daily housekeeping",
                  "High-speed WiFi",
                  "Mini refrigerator",
                  "Premium toiletries",
                ].map((feat) => (
                  <div key={feat} className="flex items-center gap-3 text-white/80 text-sm">
                    <Star size={12} fill="hsl(46,68%,47%)" className="text-gold shrink-0" />
                    {feat}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
