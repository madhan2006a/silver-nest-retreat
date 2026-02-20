import { useEffect } from "react";
import {
  Clock, Wifi, Shirt, UtensilsCrossed, Car, Users2, Bed, MapPin,
  Shield, Zap, Phone, Coffee
} from "lucide-react";
import exterior from "@/assets/exterior.jpg";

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

const services = [
  {
    Icon: Clock,
    title: "24/7 Reception",
    desc: "Our friendly front desk team is available around the clock to assist with check-in, check-out, and any requests.",
    features: ["Concierge assistance", "Luggage handling", "Wake-up calls"],
  },
  {
    Icon: Wifi,
    title: "Free High-Speed WiFi",
    desc: "Enjoy complimentary high-speed internet access throughout the property — in rooms, lobbies, and all common areas.",
    features: ["Fibre broadband", "All areas covered", "No data limits"],
  },
  {
    Icon: Shirt,
    title: "Laundry Service",
    desc: "Professional laundry and dry-cleaning services with same-day delivery available on request.",
    features: ["Same-day service", "Dry cleaning", "Ironing included"],
  },
  {
    Icon: UtensilsCrossed,
    title: "Restaurant & Dining",
    desc: "Savour culinary excellence at our in-house restaurant serving authentic cuisine with gold-standard presentation.",
    features: ["Breakfast buffet", "Room service", "Special menus"],
  },
  {
    Icon: MapPin,
    title: "Travel Assistance",
    desc: "Let our travel desk help you plan sightseeing tours, arrange transportation, and book local excursions.",
    features: ["Tour planning", "Airport transfers", "Local guidance"],
  },
  {
    Icon: Users2,
    title: "Conference Hall",
    desc: "A fully-equipped conference hall for corporate meetings, seminars, and private events with modern AV systems.",
    features: ["Projector & screen", "High-speed WiFi", "Catering available"],
  },
  {
    Icon: Car,
    title: "Parking Facility",
    desc: "Spacious and secure parking facility with 24/7 CCTV coverage, available for all guests at no extra cost.",
    features: ["24/7 CCTV", "Complimentary", "Valet on request"],
  },
  {
    Icon: Bed,
    title: "Room Service",
    desc: "24-hour in-room dining with an extensive menu, from light snacks to gourmet meals delivered to your door.",
    features: ["24-hour availability", "Express delivery", "Full menu"],
  },
  {
    Icon: Shield,
    title: "24/7 Security",
    desc: "Round-the-clock security personnel and advanced CCTV surveillance ensure your complete safety and peace of mind.",
    features: ["CCTV monitoring", "Security staff", "Safe deposit boxes"],
  },
  {
    Icon: Zap,
    title: "Power Backup",
    desc: "Full generator backup ensures uninterrupted power supply throughout your stay, including all amenities.",
    features: ["Full building backup", "Instant switchover", "Elevator included"],
  },
  {
    Icon: Coffee,
    title: "Lounge & Café",
    desc: "Relax in our elegant lounge area with premium beverages, light bites, and a calm atmosphere.",
    features: ["Premium coffee", "Light snacks", "Evening refreshments"],
  },
  {
    Icon: Phone,
    title: "Concierge Service",
    desc: "Your dedicated concierge handles reservations, special requests, and personalized recommendations.",
    features: ["Restaurant bookings", "Event tickets", "Special arrangements"],
  },
];

const Services = () => {
  useReveal();

  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="relative h-72 md:h-80 overflow-hidden">
        <img src={exterior} alt="Services" className="w-full h-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-gold text-xs uppercase tracking-[0.4em] mb-3">What We Offer</p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white">Our Services</h1>
          <div className="flex items-center gap-4 mt-4">
            <div className="h-px w-16 bg-gold/60" />
            <p className="font-display text-white/70 italic text-lg">Crafted for Your Comfort</p>
            <div className="h-px w-16 bg-gold/60" />
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 reveal">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-3">Premium Services</p>
            <h2 className="section-title">Everything You Need</h2>
            <p className="section-subtitle">From arrival to departure, we take care of it all</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map(({ Icon, title, desc, features }, i) => (
              <div
                key={i}
                className={`service-card group reveal delay-${((i % 4) + 1) * 100}`}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{ background: "hsl(218,86%,8%)", border: "2px solid hsl(46,68%,47%,0.3)" }}
                >
                  <Icon size={24} className="text-gold" />
                </div>
                <h3 className="font-serif text-lg font-bold text-navy mb-3">{title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed mb-4">{desc}</p>
                <ul className="space-y-1.5">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-foreground/50">
                      <span className="w-1 h-1 rounded-full bg-gold inline-block" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 navy-gradient text-white text-center">
        <div className="max-w-2xl mx-auto reveal">
          <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Book Your Stay</p>
          <h2 className="font-serif text-4xl font-bold mb-6">Experience All This & More</h2>
          <p className="text-white/70 mb-8">Call us now to make a reservation and experience our world-class services firsthand.</p>
          <a
            href="https://wa.me/917695967955?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services%20and%20book%20a%20stay."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
          >
            <Phone size={16} />
            WhatsApp: 7695967955
          </a>
        </div>
      </section>
    </main>
  );
};

export default Services;
