import { useEffect, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import heroRoom from "@/assets/hero-room.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import exterior from "@/assets/exterior.jpg";
import dining from "@/assets/dining.jpg";
import reception from "@/assets/reception.jpg";
import suite from "@/assets/suite.jpg";
import bathroom from "@/assets/bathroom.jpg";
import pool from "@/assets/pool.jpg";

const useReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};

const galleryImages = [
  { src: heroRoom, title: "Grand Lobby", category: "Lobby" },
  { src: roomDeluxe, title: "Deluxe Room", category: "Rooms" },
  { src: exterior, title: "Hotel Exterior", category: "Exterior" },
  { src: dining, title: "Fine Dining", category: "Dining" },
  { src: reception, title: "Reception Area", category: "Lobby" },
  { src: suite, title: "Executive Suite", category: "Rooms" },
  { src: bathroom, title: "Premium Bathroom", category: "Rooms" },
  { src: pool, title: "Swimming Pool", category: "Amenities" },
];

const categories = ["All", "Lobby", "Rooms", "Exterior", "Dining", "Amenities"];

const Gallery = () => {
  useReveal();
  const [selected, setSelected] = useState<null | typeof galleryImages[0]>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  useEffect(() => {
    if (selected) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [selected]);

  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="relative h-72 md:h-80 overflow-hidden">
        <img src={heroRoom} alt="Gallery" className="w-full h-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-gold text-xs uppercase tracking-[0.4em] mb-3">Visual Journey</p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white">Photo Gallery</h1>
          <div className="flex items-center gap-4 mt-4">
            <div className="h-px w-16 bg-gold/60" />
            <p className="font-display text-white/70 italic text-lg">A Glimpse of Royal Living</p>
            <div className="h-px w-16 bg-gold/60" />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 reveal">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-3">Our Spaces</p>
            <h2 className="section-title">Explore Silver Nest</h2>
            <p className="section-subtitle">Every frame tells a story of elegance</p>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-3 justify-center mb-10 reveal">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 text-xs uppercase tracking-widest font-medium transition-all duration-300 border ${
                  activeCategory === cat
                    ? "bg-navy text-cream border-gold"
                    : "bg-transparent text-navy border-navy/30 hover:border-gold hover:text-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((img, i) => (
              <div
                key={img.src}
                className={`gallery-item h-64 rounded-sm overflow-hidden shadow-md reveal delay-${((i % 4) + 1) * 100}`}
                onClick={() => setSelected(img)}
              >
                <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
                <div className="gallery-overlay">
                  <div className="text-center text-white">
                    <ZoomIn size={32} className="mx-auto mb-2 text-gold" />
                    <p className="font-serif text-lg font-semibold">{img.title}</p>
                    <p className="text-xs uppercase tracking-widest text-gold/80 mt-1">{img.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          style={{ background: "hsl(218,86%,5%,0.95)" }}
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-gold transition-colors"
            onClick={() => setSelected(null)}
          >
            <X size={32} />
          </button>
          <div
            className="max-w-5xl max-h-[85vh] w-full relative animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected.src}
              alt={selected.title}
              className="w-full max-h-[75vh] object-contain rounded-sm"
            />
            <div className="text-center mt-4">
              <p className="font-serif text-xl text-white font-semibold">{selected.title}</p>
              <p className="text-gold text-xs uppercase tracking-widest mt-1">{selected.category}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Gallery;
