import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import { Calendar, Instagram, MapPin, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import heroBanner from "/assets/uploads/Fashion-Illustration-LO2-Jui-Mahalley-2--1.jpg";
import logoImg from "/assets/uploads/Screenshot-2026-03-15-at-15.46.50-1.png";
import curtainPoster from "/assets/uploads/Screenshot-2026-03-15-at-21.11.25-3-1.png";
import scheduleLeft from "/assets/uploads/Screenshot-2026-03-16-at-00.08.37-2.png";
import scheduleRight from "/assets/uploads/Screenshot-2026-03-16-at-00.08.51-1.png";
import mudraHands from "/assets/uploads/image-1.png";

// ——————————————————————————————————————————
// Nav
// ——————————————————————————————————————————

function Nav() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "About", href: "#about" },
    { label: "Theme", href: "#theme" },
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
            src={logoImg}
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
// Hero — Full red artwork, no crop, RSVP only
// ——————————————————————————————————————————

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-between bg-white"
    >
      {/* Artwork — object-contain so nothing gets cut */}
      <div className="flex-1 w-full flex items-center justify-center">
        <img
          src={heroBanner}
          alt="State of Fashion 2026"
          className="w-full h-full object-contain"
          style={{ maxHeight: "calc(100vh - 120px)" }}
        />
      </div>

      {/* RSVP button pinned at bottom */}
      <div className="w-full flex items-center justify-center pb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Button
            asChild
            size="lg"
            data-ocid="hero.primary_button"
            className="bg-primary text-primary-foreground hover:opacity-90 text-sm tracking-[0.2em] uppercase font-semibold px-12 py-6 rounded-none shadow-spice transition-all duration-300"
          >
            <a href="#rsvp">RSVP Now ✦</a>
          </Button>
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
              What is
              <br />
              <span className="gold-text">SOF?</span>
            </h2>
            <div className="mt-6 w-16 h-px bg-primary" />
          </div>

          {/* Right */}
          <div>
            <p className="text-muted-foreground text-lg leading-relaxed font-body mb-6">
              State of Fashion (SOF) is a student-led fashion event organised by
              the students of FAD International, Mumbai, created to spotlight
              the coolest brands on the block! It was born from a deep love for
              creativity and the belief that fashion should be accessible,
              expressive and unapologetically diverse.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed font-body">
              This year, we go a step further. SOF celebrates the rise of
              customisation, the emergence of India on global fashion platforms
              and the fearless fusion of heritage with modernity.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ——————————————————————————————————————————
// Theme — Curtain Reveal with hands
// ——————————————————————————————————————————

function Theme() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section id="theme" className="py-28 spice-gradient overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4 font-body">
            2026 Theme
          </p>
        </motion.div>

        {/* Curtain stage */}
        <button
          type="button"
          className="relative w-full max-w-4xl mx-auto block overflow-hidden cursor-pointer focus:outline-none bg-black"
          style={{ minHeight: "560px" }}
          onClick={() => setRevealed((v) => !v)}
          data-ocid="theme.curtain.toggle"
          aria-label={revealed ? "Close curtain" : "Reveal theme"}
        >
          {/* Revealed content — the theme poster fills the entire stage */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={revealed ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: revealed ? 0.45 : 0 }}
            className="absolute inset-0"
          >
            <img
              src={curtainPoster}
              alt="Modern Masala Max: Get Spicy — SOF 2026"
              className="absolute inset-0 w-full h-full object-contain"
            />
            {/* Click-to-close hint overlaid at the bottom */}
            <div
              className="absolute bottom-0 left-0 right-0 flex items-center justify-center pb-5 pt-10"
              style={{
                background:
                  "linear-gradient(0deg, rgba(0,0,0,0.55), transparent)",
              }}
            >
              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                className="text-xs tracking-[0.3em] uppercase font-body"
                style={{ color: "oklch(0.78 0.16 75)" }}
              >
                ✦ &nbsp; Click to close &nbsp; ✦
              </motion.p>
            </div>
          </motion.div>

          {/* Left curtain panel — plain red, no text */}
          <motion.div
            animate={revealed ? { x: "-100%" } : { x: "0%" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 z-10"
            style={{
              backgroundColor: "#CC0000",
              boxShadow:
                "inset -8px 0 24px oklch(0 0 0 / 0.3), 4px 0 32px oklch(0 0 0 / 0.4)",
            }}
          >
            {/* Gold trim edge */}
            <div
              className="absolute right-0 top-0 bottom-0 w-[3px]"
              style={{
                background:
                  "linear-gradient(180deg, oklch(0.78 0.16 75 / 0.6), oklch(0.72 0.18 55 / 0.9), oklch(0.78 0.16 75 / 0.6))",
                boxShadow: "0 0 12px oklch(0.72 0.18 55 / 0.5)",
              }}
            />
          </motion.div>

          {/* Right curtain panel — plain red, no text */}
          <motion.div
            animate={revealed ? { x: "100%" } : { x: "0%" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 z-10"
            style={{
              backgroundColor: "#CC0000",
              boxShadow:
                "inset 8px 0 24px oklch(0 0 0 / 0.3), -4px 0 32px oklch(0 0 0 / 0.4)",
            }}
          >
            {/* Gold trim edge */}
            <div
              className="absolute left-0 top-0 bottom-0 w-[3px]"
              style={{
                background:
                  "linear-gradient(180deg, oklch(0.78 0.16 75 / 0.6), oklch(0.72 0.18 55 / 0.9), oklch(0.78 0.16 75 / 0.6))",
                boxShadow: "0 0 12px oklch(0.72 0.18 55 / 0.5)",
              }}
            />
          </motion.div>

          {/* Hands — centered at the curtain seam, animate outward on reveal */}
          <AnimatePresence>
            {!revealed && (
              <motion.div
                key="hands"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
              >
                <img
                  src={mudraHands}
                  alt="Hands drawing curtains"
                  className="w-64 sm:w-80 object-contain drop-shadow-xl"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Closed state — bottom hint strip */}
          <AnimatePresence>
            {!revealed && (
              <motion.div
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute bottom-0 left-0 right-0 z-30 flex items-center justify-center pb-5 pt-3"
                style={{
                  background:
                    "linear-gradient(0deg, oklch(0 0 0 / 0.5), transparent)",
                }}
              >
                <motion.p
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  className="text-xs tracking-[0.3em] uppercase font-body"
                  style={{ color: "oklch(0.78 0.16 75)" }}
                >
                  ✦ &nbsp; Click to reveal &nbsp; ✦
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>
    </section>
  );
}

// ——————————————————————————————————————————
// Event Details
// ——————————————————————————————————————————

function EventDetails() {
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
                  25th April, 2026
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
                  FAD International, Pali Hill, Bandra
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
            <h3 className="font-display text-2xl font-bold text-foreground mb-8 text-center">
              Schedule
            </h3>

            {/* Two colourful stamp boxes side by side */}
            <div className="grid grid-cols-2 gap-3 sm:gap-6">
              {/* Box 1 — left stamp */}
              <div data-ocid="event.schedule.item.1">
                <div className="overflow-hidden aspect-square w-full">
                  <img
                    src={scheduleLeft}
                    alt="Fashion Event stamp"
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="mt-4 text-center font-display text-lg font-bold text-foreground">
                  The Hottest Fashion Event Live from 2-7PM
                </p>
              </div>

              {/* Box 2 — right stamp */}
              <div data-ocid="event.schedule.item.2">
                <div className="overflow-hidden aspect-square w-full">
                  <img
                    src={scheduleRight}
                    alt="Mirchi Madness AfterParty stamp"
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="mt-4 text-center font-display text-lg font-bold text-foreground">
                  Mirchi Madness : The AfterParty from 8-10PM
                </p>
              </div>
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
                  We've got your details. See you on 25th April — dress spicy.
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
  const utm = encodeURIComponent(window.location.hostname);

  return (
    <footer className="border-t border-border bg-card py-16">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-3 gap-10 mb-10">
          {/* Brand col */}
          <div>
            <img
              src={logoImg}
              alt="State of Fashion"
              className="h-16 w-auto object-contain mb-3"
            />
            <p className="text-primary font-display italic text-sm mb-3">
              Let SOF cook, we've got extra masala this year🌶️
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
              {["About", "Theme", "Event", "RSVP"].map((l) => (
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
                href="https://www.instagram.com/_stateoffashion_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.instagram.link"
                aria-label="Instagram"
                className="text-muted-foreground hover:text-primary transition-colors p-2 border border-border hover:border-primary"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Ornamental divider */}
        <div className="ornamental-divider mb-6">
          <span className="text-primary/40 text-xs">◆◆◆</span>
        </div>

        <p className="text-center text-muted-foreground text-xs font-body tracking-wide">
          Built with love using{" "}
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
        <EventDetails />
        <RSVP />
      </main>
      <Footer />
    </>
  );
}
