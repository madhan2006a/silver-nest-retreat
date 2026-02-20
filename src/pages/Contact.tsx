import { useEffect, useState } from "react";
import { Phone, Mail, MapPin, Send, Clock, Facebook, Instagram, Twitter } from "lucide-react";
import reception from "@/assets/reception.jpg";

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

const Contact = () => {
  useReveal();

  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Construct WhatsApp message
    const message = `*Silver Nest Residency Enquiry*\n\n` +
      `*Name:* ${form.name}\n` +
      `*Email:* ${form.email}\n` +
      `*Phone:* ${form.phone || 'Not provided'}\n` +
      `*Message:* ${form.message}`;

    const whatsappUrl = `https://wa.me/917695967955?text=${encodeURIComponent(message)}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="relative h-72 md:h-80 overflow-hidden">
        <img src={reception} alt="Contact us" className="w-full h-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-gold text-xs uppercase tracking-[0.4em] mb-3">Get In Touch</p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white">Contact Us</h1>
          <div className="flex items-center gap-4 mt-4">
            <div className="h-px w-16 bg-gold/60" />
            <p className="font-display text-white/70 italic text-lg">We'd Love to Hear from You</p>
            <div className="h-px w-16 bg-gold/60" />
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-10 px-4 md:px-8 navy-gradient">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="https://wa.me/917695967955?text=Hello%2C%20I%20would%20like%20to%20chat%20with%20you%20regarding%20a%20booking."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 border border-gold/20 hover:border-gold/60 transition-all group"
          >
            <div className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center group-hover:bg-gold/10 transition-all">
              <Phone size={20} className="text-gold" />
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider">WhatsApp Now</p>
              <p className="text-white font-semibold text-lg">+91 7695967955</p>
            </div>
          </a>
          <a
            href="mailto:madhanprivate@gmail.com"
            className="flex items-center gap-4 p-5 border border-gold/20 hover:border-gold/60 transition-all group"
          >
            <div className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center group-hover:bg-gold/10 transition-all">
              <Mail size={20} className="text-gold" />
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider">Email Us</p>
              <p className="text-white font-semibold text-sm">madhanprivate@gmail.com</p>
            </div>
          </a>
          <div className="flex items-center gap-4 p-5 border border-gold/20">
            <div className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center">
              <Clock size={20} className="text-gold" />
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider">Check-in Hours</p>
              <p className="text-white font-semibold">24 Hours / 7 Days</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main contact section */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="reveal">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-3">Send a Message</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-2">
              Book Your Stay
            </h2>
            <p className="text-foreground/60 mb-8 text-sm leading-relaxed">
              Fill out the form below and Admin Madhan's team will get back to you within 2 hours to confirm your reservation.
            </p>

            {submitted && (
              <div className="mb-6 p-4 border border-gold/50 bg-gold/5 text-navy text-sm flex items-center gap-3 animate-fade-in">
                <span className="text-gold text-lg">✦</span>
                <span>Thank you! Your enquiry has been sent. We'll contact you shortly.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-foreground/50 mb-2 font-medium">
                    Full Name *
                  </label>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-3 border border-border bg-white text-foreground text-sm placeholder:text-foreground/30 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-foreground/50 mb-2 font-medium">
                    Phone Number
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 xxxxxxxxxx"
                    className="w-full px-4 py-3 border border-border bg-white text-foreground text-sm placeholder:text-foreground/30 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-foreground/50 mb-2 font-medium">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border border-border bg-white text-foreground text-sm placeholder:text-foreground/30 focus:outline-none focus:border-gold transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-foreground/50 mb-2 font-medium">
                  Message / Enquiry *
                </label>
                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us about your stay requirements, check-in/out dates, number of guests..."
                  className="w-full px-4 py-3 border border-border bg-white text-foreground text-sm placeholder:text-foreground/30 focus:outline-none focus:border-gold transition-colors resize-none"
                />
              </div>
              <div className="flex flex-wrap gap-4">
                <button type="submit" className="btn-navy">
                  <Send size={15} />
                  WhatsApp Enquiry
                </button>
                <a
                  href="https://wa.me/917695967955?text=Hello%2C%20I%20would%20like%20to%20book%20a%20stay.%20Please%20guide%20me."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  <Phone size={15} />
                  WhatsApp Now
                </a>
              </div>
            </form>
          </div>

          {/* Info panel */}
          <div className="reveal delay-200 space-y-8">
            <div>
              <p className="text-gold text-xs uppercase tracking-[0.4em] mb-3">Find Us</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-6">
                Our Location
              </h2>
              <div className="space-y-5">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center shrink-0 mt-0.5" style={{ background: "hsl(218,86%,8%)" }}>
                    <MapPin size={16} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-navy text-sm uppercase tracking-wider mb-1">Address</p>
                    <p className="text-foreground/60 text-sm leading-relaxed">
                      Silver Nest Residency,<br />
                      Main Road, Tamil Nadu, India
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center shrink-0" style={{ background: "hsl(218,86%,8%)" }}>
                    <Phone size={16} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-navy text-sm uppercase tracking-wider mb-1">WhatsApp</p>
                    <a
                      href="https://wa.me/917695967955"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/60 text-sm hover:text-gold transition-colors"
                    >
                      +91 7695967955
                    </a>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center shrink-0" style={{ background: "hsl(218,86%,8%)" }}>
                    <Mail size={16} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-navy text-sm uppercase tracking-wider mb-1">Email</p>
                    <a href="mailto:madhanprivate@gmail.com" className="text-foreground/60 text-sm hover:text-gold transition-colors">
                      madhanprivate@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map embed */}
            <div className="h-64 w-full overflow-hidden border border-border">
              <iframe
                title="Silver Nest Residency Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d157.1234567!2d79.9864!3d10.7905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a557343e7b1e7b1%3A0x1b1b1b1b1b1b1b1b!2sSilver%20Nest%20Residency!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Social */}
            <div>
              <p className="font-semibold text-navy text-sm uppercase tracking-wider mb-4">Follow Us</p>
              <div className="flex gap-3">
                {[
                  { Icon: Facebook, href: "https://facebook.com/silvernestresidency", label: "Facebook" },
                  { Icon: Instagram, href: "https://instagram.com/silvernestresidency", label: "Instagram" },
                  { Icon: Twitter, href: "https://twitter.com/silvernest", label: "Twitter" },
                ].map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-full border border-navy/30 flex items-center justify-center text-navy/50 hover:bg-navy hover:text-gold hover:border-navy transition-all duration-300"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admin info banner */}
      <section className="py-12 px-4 navy-gradient text-white text-center">
        <p className="text-gold text-xs uppercase tracking-[0.4em] mb-2">Management</p>
        <p className="font-serif text-2xl font-bold mb-1">Admin: <span className="text-gold">Madhan</span></p>
        <p className="text-white/60 text-sm">📲 WhatsApp: 7695967955 &nbsp;·&nbsp; ✉ madhanprivate@gmail.com</p>
      </section>
    </main>
  );
};

export default Contact;
