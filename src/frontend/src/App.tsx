import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import {
  Calendar,
  Clock,
  Instagram,
  MapPin,
  Menu,
  Sparkles,
  Twitter,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";

// ——————————————————————————————————————————
// Data
// ——————————————————————————————————————————

const BRANDS = [
  {
    name: "Rang Studio",
    desc: "Vibrant block-print silhouettes reimagined for urban streets.",
    img: "/assets/generated/brand-rang-studio.dim_400x300.jpg",
  },
  {
    name: "Mirchi Label",
    desc: "Spicy streetwear with chilli-red motifs and attitude.",
    img: "/assets/generated/brand-mirchi-label.dim_400x300.jpg",
  },
  {
    name: "Tikka Threads",
    desc: "Turmeric-dyed fabrics fused with contemporary tailoring.",
    img: "/assets/generated/brand-tikka-threads.dim_400x300.jpg",
  },
  {
    name: "Gulal Co.",
    desc: "Festival-colour palettes in every drop, every season.",
    img: "/assets/generated/brand-gulal-co.dim_400x300.jpg",
  },
  {
    name: "Masala Muse",
    desc: "Spice-market textures woven into minimal luxury pieces.",
    img: "/assets/generated/brand-masala-muse.dim_400x300.jpg",
  },
  {
    name: "Desi Edit",
    desc: "Bold block-print geometry for the globally conscious wearer.",
    img: "/assets/generated/brand-desi-edit.dim_400x300.jpg",
  },
];

const THEME_PILLARS = [
  {
    icon: "✦",
    title: "Modern Masala",
    desc: "The daring fusion of Indian desi culture and cutting-edge contemporary fashion — where centuries of craftsmanship collide with today's global trends.",
  },
  {
    icon: "🌶",
    title: "Get Spicy",
    desc: "Bold, expressive, unapologetic customisation. Your body, your rules, your spice level. Turn up the heat on every look.",
  },
  {
    icon: "◈",
    title: "Desi Aesthetic",
    desc: "Celebrating South Asian visual heritage in modern contexts — from block-print motifs to kalamkari to the vivid chaos of a bazaar.",
  },
];

// ——————————————————————————————————————————
// Nav
// ——————————————————————————————————————————

function Nav() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "About", href: "#about" },
    { label: "Theme", href: "#theme" },
    { label: "Brands", href: "#brands" },
    { label: "Event", href: "#event" },
    { label: "RSVP", href: "#rsvp" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <a
          href="#hero"
          data-ocid="nav.link"
          className="flex items-center gap-3"
        >
          <img
            src="/assets/generated/sof-logo-transparent.dim_600x300.png"
            alt="State of Fashion"
            className="h-10 w-auto object-contain"
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              data-ocid={`nav.${l.label.toLowerCase()}.link`}
              className="text-sm font-medium tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden text-foreground p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-background border-t border-border"
          >
            <nav className="flex flex-col px-6 py-4 gap-4">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  data-ocid={`nav.${l.label.toLowerCase()}.link`}
                  className="text-sm font-medium tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ——————————————————————————————————————————
// Hero
// ——————————————————————————————————————————

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: "url('/assets/generated/hero-bg.dim_1600x900.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-background/75" />
      {/* Warm spice glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 60%, oklch(0.55 0.20 30 / 0.25), transparent)",
        }}
      />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          {/* Eyebrow */}
          <p className="text-xs tracking-[0.35em] uppercase text-primary mb-6 font-body">
            A Student-Led Fashion Initiative
          </p>

          {/* Main title */}
          <h1 className="font-display text-6xl sm:text-8xl md:text-[110px] font-bold leading-none tracking-tight mb-6 gold-text">
            STATE OF
            <br />
            FASHION
          </h1>

          {/* Theme subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="ornamental-divider mb-6"
          >
            <span className="text-primary text-lg sm:text-2xl font-display italic font-medium tracking-wide">
              Modern Masala Max: Get Spicy
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto mb-10 font-body tracking-wide"
          >
            A student-led platform for up-and-coming fashion brands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <Button
              asChild
              size="lg"
              data-ocid="hero.primary_button"
              className="bg-primary text-primary-foreground hover:opacity-90 text-sm tracking-[0.2em] uppercase font-semibold px-10 py-6 rounded-none shadow-spice transition-all duration-300"
            >
              <a href="#rsvp">RSVP Now ✦</a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-primary/50 text-2xl"
        >
          ↓
        </motion.div>
      </div>
    </section>
  );
}

// ——————————————————————————————————————————
// About
// ——————————————————————————————————————————

function About() {
  return (
    <section id="about" className="py-28 mandala-bg geo-pattern">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center"
        >
          {/* Left */}
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4 font-body">
              Our Story
            </p>
            <h2 className="font-display text-5xl sm:text-6xl font-bold leading-tight text-foreground">
              We Are
              <br />
              <span className="gold-text">State of Fashion</span>
            </h2>
            <div className="mt-6 w-16 h-px bg-primary" />
          </div>

          {/* Right */}
          <div>
            <p className="text-muted-foreground text-lg leading-relaxed font-body mb-6">
              State of Fashion is a bold, student-led fashion event that exists
              to champion emerging and up-and-coming brands — giving them a real
              runway, a real audience, and a real moment to shine.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed font-body mb-6">
              Born out of a deep love for creativity and a frustration with the
              barriers facing new designers, we believe fashion should be
              accessible, expressive, and unapologetically diverse.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed font-body">
              This year, we go further. Under the theme{" "}
              <span className="text-primary font-semibold">
                Modern Masala Max: Get Spicy
              </span>
              , we celebrate customisation, desi aesthetics, and the fearless
              fusion of heritage and modernity.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ——————————————————————————————————————————
// Theme
// ——————————————————————————————————————————

function Theme() {
  return (
    <section id="theme" className="py-28 spice-gradient overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4 font-body">
            2026 Theme
          </p>
          <h2 className="font-display text-5xl sm:text-7xl font-bold gold-text leading-tight">
            Modern Masala Max
          </h2>
          <p className="font-display text-3xl sm:text-4xl italic text-primary mt-2">
            Get Spicy
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {THEME_PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative p-8 border border-primary/20 bg-card/60 backdrop-blur-sm"
              data-ocid={`theme.card.${i + 1}`}
            >
              {/* Corner ornaments */}
              <span className="absolute top-3 left-3 text-primary/30 text-xs">
                ◆
              </span>
              <span className="absolute top-3 right-3 text-primary/30 text-xs">
                ◆
              </span>
              <span className="absolute bottom-3 left-3 text-primary/30 text-xs">
                ◆
              </span>
              <span className="absolute bottom-3 right-3 text-primary/30 text-xs">
                ◆
              </span>

              <div className="text-4xl mb-5">{p.icon}</div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                {p.title}
              </h3>
              <p className="text-muted-foreground font-body leading-relaxed">
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ——————————————————————————————————————————
// Brands
// ——————————————————————————————————————————

function Brands() {
  return (
    <section id="brands" className="py-28 mandala-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4 font-body">
            Featured
          </p>
          <h2 className="font-display text-5xl sm:text-6xl font-bold text-foreground">
            The <span className="gold-text">Brands</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRANDS.map((brand, i) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="brand-card-hover group cursor-pointer"
              data-ocid={`brands.item.${i + 1}`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={brand.img}
                  alt={brand.name}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
              </div>
              <div className="p-5 border border-t-0 border-border bg-card">
                <h3 className="font-display text-xl font-bold text-foreground mb-1">
                  {brand.name}
                </h3>
                <p className="text-muted-foreground text-sm font-body">
                  {brand.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ——————————————————————————————————————————
// Event Details
// ——————————————————————————————————————————

function EventDetails() {
  const schedule = [
    {
      time: "5:00 PM",
      label: "Registration & Welcome",
      icon: <Clock size={16} />,
    },
    {
      time: "6:00 PM",
      label: "The Fashion Show",
      icon: <Sparkles size={16} />,
    },
    {
      time: "8:00 PM",
      label: "Networking & Afterparty",
      icon: <Sparkles size={16} />,
    },
  ];

  return (
    <section id="event" className="py-28 spice-gradient">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4 font-body">
            Join Us
          </p>
          <h2 className="font-display text-5xl sm:text-6xl font-bold text-foreground">
            Event <span className="gold-text">Details</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Date & Venue */}
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex gap-4 items-start p-6 border border-primary/20 bg-card/60"
              data-ocid="event.date.card"
            >
              <Calendar size={28} className="text-primary mt-1 shrink-0" />
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mb-1">
                  Date
                </p>
                <p className="font-display text-2xl font-bold text-foreground">
                  March 28, 2026
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex gap-4 items-start p-6 border border-primary/20 bg-card/60"
              data-ocid="event.venue.card"
            >
              <MapPin size={28} className="text-primary mt-1 shrink-0" />
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mb-1">
                  Venue
                </p>
                <p className="font-display text-2xl font-bold text-foreground">
                  Main Auditorium, Campus
                </p>
              </div>
            </motion.div>
          </div>

          {/* Schedule */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-display text-2xl font-bold text-foreground mb-6 text-center">
              Schedule
            </h3>
            <div className="space-y-0">
              {schedule.map((item, i) => (
                <div
                  key={item.time}
                  className="flex items-center gap-6 p-5 border border-border bg-card/40 hover:bg-card/80 transition-colors"
                  data-ocid={`event.schedule.item.${i + 1}`}
                >
                  <div className="text-primary">{item.icon}</div>
                  <span className="font-display text-xl font-bold text-primary w-24 shrink-0">
                    {item.time}
                  </span>
                  <span className="text-foreground font-body tracking-wide">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ——————————————————————————————————————————
// RSVP
// ——————————————————————————————————————————

function RSVP() {
  const { actor } = useActor();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setLoading(true);
    try {
      await actor.submit(name, email, message || null);
      setSuccess(true);
      setName("");
      setEmail("");
      setMessage("");
      toast.success("You're on the list! See you at the show. ✦");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="rsvp" className="py-28 mandala-bg geo-pattern">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mx-auto"
        >
          <div className="text-center mb-12">
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4 font-body">
              Limited Seats
            </p>
            <h2 className="font-display text-5xl sm:text-6xl font-bold text-foreground">
              Secure Your <span className="gold-text">Spot</span>
            </h2>
          </div>

          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center p-12 border border-primary/30 bg-card/60"
                data-ocid="rsvp.success_state"
              >
                <div className="text-5xl mb-4">✦</div>
                <h3 className="font-display text-3xl font-bold text-primary mb-2">
                  You're In!
                </h3>
                <p className="text-muted-foreground font-body">
                  We've got your details. See you on March 28th — dress spicy.
                </p>
                <Button
                  variant="outline"
                  className="mt-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-none tracking-widest uppercase text-xs"
                  onClick={() => setSuccess(false)}
                  data-ocid="rsvp.secondary_button"
                >
                  Submit Another
                </Button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                ref={formRef}
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 p-8 border border-border bg-card/60 backdrop-blur-sm"
                data-ocid="rsvp.panel"
              >
                <div className="space-y-2">
                  <Label
                    htmlFor="rsvp-name"
                    className="text-xs tracking-[0.2em] uppercase font-body text-muted-foreground"
                  >
                    Full Name *
                  </Label>
                  <Input
                    id="rsvp-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="e.g. Priya Sharma"
                    className="rounded-none border-border bg-input/50 text-foreground placeholder:text-muted-foreground/50 focus:ring-primary"
                    data-ocid="rsvp.input"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="rsvp-email"
                    className="text-xs tracking-[0.2em] uppercase font-body text-muted-foreground"
                  >
                    Email Address *
                  </Label>
                  <Input
                    id="rsvp-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="e.g. priya@example.com"
                    className="rounded-none border-border bg-input/50 text-foreground placeholder:text-muted-foreground/50"
                    data-ocid="rsvp.input"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="rsvp-message"
                    className="text-xs tracking-[0.2em] uppercase font-body text-muted-foreground"
                  >
                    Note / Message{" "}
                    <span className="text-muted-foreground/50">(optional)</span>
                  </Label>
                  <Textarea
                    id="rsvp-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us why you're excited..."
                    rows={3}
                    className="rounded-none border-border bg-input/50 text-foreground placeholder:text-muted-foreground/50 resize-none"
                    data-ocid="rsvp.textarea"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading || !actor}
                  className="w-full rounded-none bg-primary text-primary-foreground hover:opacity-90 text-xs tracking-[0.25em] uppercase py-6 font-semibold shadow-spice transition-all duration-300 disabled:opacity-50"
                  data-ocid="rsvp.submit_button"
                >
                  {loading ? (
                    <span className="animate-pulse">Registering...</span>
                  ) : (
                    "Register Interest ✦"
                  )}
                </Button>

                {loading && (
                  <p
                    className="text-center text-xs text-muted-foreground"
                    data-ocid="rsvp.loading_state"
                  >
                    Submitting your details...
                  </p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

// ——————————————————————————————————————————
// Footer
// ——————————————————————————————————————————

function Footer() {
  const year = new Date().getFullYear();
  const utm = encodeURIComponent(window.location.hostname);

  return (
    <footer className="border-t border-border bg-card py-16">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-3 gap-10 mb-10">
          {/* Brand col */}
          <div>
            <h3 className="font-display text-2xl font-bold gold-text mb-2">
              State of Fashion
            </h3>
            <p className="text-primary font-display italic text-sm mb-3">
              Modern Masala Max: Get Spicy
            </p>
            <p className="text-muted-foreground text-sm font-body">
              A student-led fashion initiative.
            </p>
          </div>

          {/* Nav col */}
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mb-4">
              Quick Links
            </p>
            <ul className="space-y-2">
              {["About", "Theme", "Brands", "Event", "RSVP"].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    data-ocid={`footer.${l.toLowerCase()}.link`}
                    className="text-muted-foreground hover:text-primary text-sm font-body transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social col */}
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mb-4">
              Follow Us
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                data-ocid="footer.instagram.link"
                aria-label="Instagram"
                className="text-muted-foreground hover:text-primary transition-colors p-2 border border-border hover:border-primary"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://x.com"
                data-ocid="footer.twitter.link"
                aria-label="Twitter / X"
                className="text-muted-foreground hover:text-primary transition-colors p-2 border border-border hover:border-primary"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Ornamental divider */}
        <div className="ornamental-divider mb-6">
          <span className="text-primary/40 text-xs">◆◆◆</span>
        </div>

        <p className="text-center text-muted-foreground text-xs font-body tracking-wide">
          © {year}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${utm}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

// ——————————————————————————————————————————
// App
// ——————————————————————————————————————————

export default function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Nav />
      <main className="pt-[64px]">
        <Hero />
        <About />
        <Theme />
        <Brands />
        <EventDetails />
        <RSVP />
      </main>
      <Footer />
    </>
  );
}
