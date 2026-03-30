import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle,
  ChevronRight,
  Loader2,
  Menu as MenuIcon,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SiFacebook, SiGoogle, SiInstagram } from "react-icons/si";
import { useActor } from "./hooks/useActor";

// ---- Language types ----
type Lang = "DE" | "EN";

const t = {
  DE: {
    demoBanner: "Möchten Sie auch so eine Website für Ihr Restaurant? →",
    demoBannerBtn: "Jetzt anfragen",
    demoSubtitle: "Demo Website – Built by Your Agency",
    navHome: "Startseite",
    navMenu: "Speisekarte",
    navReservation: "Reservierung",
    navContact: "Kontakt",
    heroHeadline: "Wo jeder Bissen eine Geschichte erzählt",
    heroSub: "Erleben Sie kulinarische Vielfalt im Herzen Berlins",
    heroCta1: "Tisch reservieren",
    heroCta2: "Menü entdecken",
    storyHeading: "Unsere Geschichte",
    storyBody:
      "Urban Bites Berlin entstand aus der Leidenschaft für Vielfalt. Unsere Küche vereint Aromen aus Berlin und der ganzen Welt – von herzhaften Burgern über cremige Pasta bis hin zu würzigen Currys und exotischen Mezze-Platten.",
    stat1: "500+ Gerichte serviert täglich",
    stat2: "12 Jahre Erfahrung",
    stat3: "⭐ 4.9 Google Rating",
    stat4: "100% Frische Zutaten",
    menuHeading: "Unsere Highlights",
    menuBtn: "Vollständige Speisekarte",
    dish1Name: "Berliner Signature Burger",
    dish1Desc: "Mit karamellisierten Zwiebeln, Cheddar & hausgemachter Soße",
    dish2Name: "Trüffel Tagliatelle",
    dish2Desc: "Cremige Sauce, Parmesanspäne & schwarzer Trüffel",
    dish3Name: "Lammcurry nach Hausart",
    dish3Desc: "Safranreis, frischer Koriander & Granatapfelkerne",
    dish4Name: "Superfood Bowl",
    dish4Desc: "Quinoa, Süßkartoffeln, Avocado & Tahini",
    reserveHeading: "Tisch Reservieren",
    reserveName: "Name",
    reserveEmail: "E-Mail",
    reserveDate: "Datum",
    reserveTime: "Uhrzeit",
    reserveGuests: "Gäste",
    reserveMessage: "Nachricht (optional)",
    reserveBtn: "Reservierung anfragen",
    reserveSuccess: "Vielen Dank! Wir bestätigen Ihre Reservierung bald.",
    whyHeading:
      "Warum Berliner Restaurants eine professionelle Website brauchen",
    whySub:
      "In einer Stadt mit über 7.000 Restaurants entscheidet Ihre Online-Präsenz",
    why1Title: "Online-Bestellungen",
    why1Desc: "Bis zu 40% mehr Umsatz durch Online-Bestellungen",
    why2Title: "Tischreservierungen",
    why2Desc: "Weniger Telefonanrufe, mehr Buchungen rund um die Uhr",
    why3Title: "Google Sichtbarkeit",
    why3Desc: "Werden Sie gefunden wenn Gäste nach Restaurants suchen",
    why4Title: "Mobil-Optimiert",
    why4Desc: "Über 70% Ihrer Kunden suchen auf dem Smartphone",
    whyBtn: "Kostenlose Demo buchen",
    contactHeading: "Ihre Restaurant-Website – Jetzt starten",
    contactSub:
      "Füllen Sie das Formular aus und wir melden uns innerhalb von 24 Stunden",
    contactRestaurant: "Restaurantname",
    contactLocation: "Standort / Stadt",
    contactPhone: "Telefon",
    contactWhatsApp: "WhatsApp",
    contactMessage: "Nachricht",
    contactBtn: "Kostenlos anfragen",
    contactSuccess: "Vielen Dank! Wir melden uns bald.",
    footerAddress: "Unter den Linden 42, 10117 Berlin",
    footerPhone: "+49 30 1234567",
    footerEmail: "info@urbanbites-berlin.de",
    footerLinks: "Schnelllinks",
    footerHours: "Öffnungszeiten",
    footerHours1: "Mo – Fr: 11:00 – 22:00 Uhr",
    footerHours2: "Sa – So: 10:00 – 23:00 Uhr",
    footerCopy:
      "© 2026 Urban Bites Berlin. Demo Website – Built by Your Agency",
  },
  EN: {
    demoBanner: "Want a website like this for your restaurant? →",
    demoBannerBtn: "Get This Website",
    demoSubtitle: "Demo Website – Built by Your Agency",
    navHome: "Home",
    navMenu: "Menu",
    navReservation: "Reservation",
    navContact: "Contact",
    heroHeadline: "Where Every Bite Tells a Story",
    heroSub: "Experience culinary diversity in the heart of Berlin",
    heroCta1: "Reserve a Table",
    heroCta2: "Explore Menu",
    storyHeading: "Our Story",
    storyBody:
      "Urban Bites Berlin was born from a passion for diversity. Our kitchen unites flavors from Berlin and around the world – from hearty burgers to creamy pasta, spicy curries, and exotic mezze platters.",
    stat1: "500+ dishes served daily",
    stat2: "12 years of experience",
    stat3: "⭐ 4.9 Google Rating",
    stat4: "100% Fresh Ingredients",
    menuHeading: "Menu Highlights",
    menuBtn: "View Full Menu",
    dish1Name: "Berlin Signature Burger",
    dish1Desc: "With caramelized onions, cheddar & house sauce",
    dish2Name: "Truffle Tagliatelle",
    dish2Desc: "Creamy sauce, parmesan shavings & black truffle",
    dish3Name: "House Lamb Curry",
    dish3Desc: "Saffron rice, fresh cilantro & pomegranate seeds",
    dish4Name: "Superfood Bowl",
    dish4Desc: "Quinoa, sweet potato, avocado & tahini",
    reserveHeading: "Reserve a Table",
    reserveName: "Name",
    reserveEmail: "Email",
    reserveDate: "Date",
    reserveTime: "Time",
    reserveGuests: "Guests",
    reserveMessage: "Message (optional)",
    reserveBtn: "Request Reservation",
    reserveSuccess: "Thank you! We'll confirm your reservation shortly.",
    whyHeading: "Why Berlin Restaurants Need a Professional Website",
    whySub:
      "In a city with over 7,000 restaurants, your online presence is everything",
    why1Title: "Online Orders",
    why1Desc: "Up to 40% more revenue through online ordering",
    why2Title: "Table Bookings",
    why2Desc: "Fewer calls, more bookings around the clock",
    why3Title: "Google Visibility",
    why3Desc: "Be found when guests search for restaurants nearby",
    why4Title: "Mobile-Optimized",
    why4Desc: "Over 70% of your customers browse on their phone",
    whyBtn: "Book a Free Demo",
    contactHeading: "Your Restaurant Website – Start Now",
    contactSub: "Fill out the form and we'll get back to you within 24 hours",
    contactRestaurant: "Restaurant Name",
    contactLocation: "Location / City",
    contactPhone: "Phone",
    contactWhatsApp: "WhatsApp",
    contactMessage: "Message",
    contactBtn: "Request for Free",
    contactSuccess: "Thank you! We'll be in touch soon.",
    footerAddress: "Unter den Linden 42, 10117 Berlin",
    footerPhone: "+49 30 1234567",
    footerEmail: "info@urbanbites-berlin.de",
    footerLinks: "Quick Links",
    footerHours: "Opening Hours",
    footerHours1: "Mon – Fri: 11:00 – 22:00",
    footerHours2: "Sat – Sun: 10:00 – 23:00",
    footerCopy:
      "© 2026 Urban Bites Berlin. Demo Website – Built by Your Agency",
  },
};

// ---- Fade-in hook ----
function useFadeIn() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

// ---- Time slots ----
function generateTimeSlots() {
  const slots: string[] = [];
  for (let h = 12; h <= 22; h++) {
    slots.push(`${String(h).padStart(2, "0")}:00`);
    if (h < 22) slots.push(`${String(h).padStart(2, "0")}:30`);
  }
  return slots;
}

const timeSlots = generateTimeSlots();

// ---- App ----
export default function App() {
  const [lang, setLang] = useState<Lang>("DE");
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const tx = t[lang];

  const scrollToContact = useCallback(() => {
    document
      .getElementById("contact-form")
      ?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky Demo Banner */}
      {!bannerDismissed && (
        <div
          data-ocid="demo.banner"
          className="sticky top-0 z-50 flex items-center justify-center gap-3 px-4 py-2.5 text-sm font-medium"
          style={{ background: "oklch(0.72 0.09 72)" }}
        >
          <span className="text-[oklch(0.09_0_0)] font-semibold text-center">
            {tx.demoBanner}
          </span>
          <button
            type="button"
            data-ocid="demo.primary_button"
            onClick={scrollToContact}
            className="shrink-0 bg-[oklch(0.09_0_0)] text-[oklch(0.93_0.01_80)] px-3 py-1 rounded font-semibold text-xs hover:bg-[oklch(0.15_0_0)] transition-colors"
          >
            {tx.demoBannerBtn}
          </button>
          <button
            type="button"
            data-ocid="demo.close_button"
            onClick={() => setBannerDismissed(true)}
            className="ml-auto text-[oklch(0.09_0_0)] hover:opacity-70 transition-opacity"
            aria-label="Close banner"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-border bg-[oklch(0.09_0_0/0.95)] backdrop-blur-md">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold text-primary tracking-wide">
              Urban Bites Berlin
            </span>
            <span className="text-[10px] text-muted-foreground tracking-widest uppercase">
              {tx.demoSubtitle}
            </span>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6 text-sm">
            <button
              type="button"
              data-ocid="nav.home.link"
              onClick={() => scrollToSection("hero")}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              {tx.navHome}
            </button>
            <button
              type="button"
              data-ocid="nav.menu.link"
              onClick={() => scrollToSection("menu")}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              {tx.navMenu}
            </button>
            <button
              type="button"
              data-ocid="nav.reservation.link"
              onClick={() => scrollToSection("reservations")}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              {tx.navReservation}
            </button>
            <button
              type="button"
              data-ocid="nav.contact.link"
              onClick={scrollToContact}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              {tx.navContact}
            </button>
          </div>

          <div className="flex items-center gap-3">
            {/* Language toggle */}
            <div
              data-ocid="nav.lang.toggle"
              className="flex rounded overflow-hidden border border-border text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setLang("DE")}
                className={`px-2.5 py-1 transition-colors ${
                  lang === "DE"
                    ? "bg-primary text-[oklch(0.09_0_0)]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                DE
              </button>
              <button
                type="button"
                onClick={() => setLang("EN")}
                className={`px-2.5 py-1 transition-colors ${
                  lang === "EN"
                    ? "bg-primary text-[oklch(0.09_0_0)]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                EN
              </button>
            </div>
            {/* Mobile menu */}
            <button
              type="button"
              className="md:hidden text-muted-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <MenuIcon size={20} />
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-[oklch(0.11_0_0)] px-4 pb-4 flex flex-col gap-3 text-sm">
            <button
              type="button"
              data-ocid="mobile.nav.home.link"
              onClick={() => scrollToSection("hero")}
              className="py-2 text-left text-muted-foreground hover:text-primary"
            >
              {tx.navHome}
            </button>
            <button
              type="button"
              data-ocid="mobile.nav.menu.link"
              onClick={() => scrollToSection("menu")}
              className="py-2 text-left text-muted-foreground hover:text-primary"
            >
              {tx.navMenu}
            </button>
            <button
              type="button"
              data-ocid="mobile.nav.reservation.link"
              onClick={() => scrollToSection("reservations")}
              className="py-2 text-left text-muted-foreground hover:text-primary"
            >
              {tx.navReservation}
            </button>
            <button
              type="button"
              data-ocid="mobile.nav.contact.link"
              onClick={scrollToContact}
              className="py-2 text-left text-muted-foreground hover:text-primary"
            >
              {tx.navContact}
            </button>
          </div>
        )}
      </header>

      <main>
        {/* 1. Hero */}
        <HeroSection tx={tx} scrollToSection={scrollToSection} />

        {/* 2. Our Story */}
        <StorySection tx={tx} />

        {/* 3. Menu */}
        <MenuSection tx={tx} />

        {/* 4. Gallery */}
        <GallerySection />

        {/* 5. Reservations */}
        <ReservationsSection tx={tx} lang={lang} />

        {/* 6. Why Berlin */}
        <WhySection tx={tx} scrollToContact={scrollToContact} />

        {/* 7. Owner Lead Capture */}
        <ContactSection tx={tx} />
      </main>

      {/* 8. Footer */}
      <FooterSection
        tx={tx}
        scrollToSection={scrollToSection}
        scrollToContact={scrollToContact}
      />
    </div>
  );
}

// ---- Hero ----
function HeroSection({
  tx,
  scrollToSection,
}: {
  tx: typeof t.DE;
  scrollToSection: (id: string) => void;
}) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-restaurant.dim_1600x900.jpg"
          alt="Urban Bites Berlin Restaurant"
          className="w-full h-full object-cover"
          style={{ background: "oklch(0.09 0 0)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, oklch(0.09 0 0 / 0.6) 0%, oklch(0.09 0 0 / 0.75) 60%, oklch(0.09 0 0 / 0.95) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div
          className="inline-block mb-6 text-xs tracking-[0.3em] uppercase font-semibold px-4 py-1.5 rounded-full border"
          style={{
            borderColor: "oklch(0.72 0.09 72 / 0.5)",
            color: "oklch(0.72 0.09 72)",
          }}
        >
          Berlin · Mitte
        </div>
        <h1
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          style={{
            color: "oklch(0.97 0.01 80)",
            textShadow: "0 2px 40px oklch(0 0 0 / 0.5)",
          }}
        >
          {tx.heroHeadline}
        </h1>
        <p className="text-lg sm:text-xl mb-10 text-[oklch(0.80_0.01_80)] max-w-2xl mx-auto">
          {tx.heroSub}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            data-ocid="hero.reservation.primary_button"
            onClick={() => scrollToSection("reservations")}
            size="lg"
            className="bg-primary text-[oklch(0.09_0_0)] font-semibold hover:bg-[oklch(0.80_0.10_72)] px-8 text-base"
          >
            {tx.heroCta1}
          </Button>
          <Button
            data-ocid="hero.menu.secondary_button"
            onClick={() => scrollToSection("menu")}
            size="lg"
            variant="outline"
            className="border-primary text-primary font-semibold hover:bg-primary hover:text-[oklch(0.09_0_0)] px-8 text-base gold-hover"
          >
            {tx.heroCta2}
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-primary opacity-60" />
      </div>
    </section>
  );
}

// ---- Story ----
function StorySection({ tx }: { tx: typeof t.DE }) {
  const ref = useFadeIn() as React.RefObject<HTMLElement>;
  return (
    <section
      ref={ref as React.RefObject<HTMLSelectElement>}
      id="story"
      className="py-24 px-4 fade-in-section"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <div className="text-xs tracking-[0.25em] uppercase text-primary mb-3 font-semibold">
            Urban Bites Berlin
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-6 leading-tight">
            {tx.storyHeading}
          </h2>
          <div className="w-16 h-0.5 bg-primary mb-6" />
          <p className="text-[oklch(0.70_0.01_80)] leading-relaxed text-lg">
            {tx.storyBody}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-6">
          {[
            { value: tx.stat1, id: "stat1" },
            { value: tx.stat2, id: "stat2" },
            { value: tx.stat3, id: "stat3" },
            { value: tx.stat4, id: "stat4" },
          ].map((s) => (
            <div
              key={s.id}
              className="bg-card border border-border rounded-lg p-5 flex flex-col gap-1"
              style={{ boxShadow: "0 0 24px oklch(0.72 0.09 72 / 0.05)" }}
            >
              <span className="text-sm font-medium text-primary leading-snug">
                {s.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---- Menu ----
const dishes = [
  {
    image: "/assets/generated/dish-burger.dim_800x600.jpg",
    price: "€16.90",
  },
  {
    image: "/assets/generated/dish-pasta.dim_800x600.jpg",
    price: "€18.50",
  },
  {
    image: "/assets/generated/dish-curry.dim_800x600.jpg",
    price: "€19.90",
  },
  {
    image: "/assets/generated/dish-bowl.dim_800x600.jpg",
    price: "€14.50",
  },
];

function MenuSection({ tx }: { tx: typeof t.DE }) {
  const ref = useFadeIn() as React.RefObject<HTMLElement>;
  const dishNames = [tx.dish1Name, tx.dish2Name, tx.dish3Name, tx.dish4Name];
  const dishDescs = [tx.dish1Desc, tx.dish2Desc, tx.dish3Desc, tx.dish4Desc];

  return (
    <section
      ref={ref as React.RefObject<HTMLSelectElement>}
      id="menu"
      className="py-24 px-4 fade-in-section"
      style={{ background: "oklch(0.11 0 0)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-xs tracking-[0.25em] uppercase text-primary mb-3 font-semibold">
            Menu
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold">
            {tx.menuHeading}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {dishes.map((dish, i) => (
            <article
              key={dish.image}
              data-ocid={`menu.item.${i + 1}`}
              className="bg-card border border-border rounded-xl overflow-hidden group transition-transform hover:-translate-y-1"
              style={{ boxShadow: "0 4px 24px oklch(0 0 0 / 0.4)" }}
            >
              <div
                className="aspect-[4/3] overflow-hidden"
                style={{ background: "oklch(0.15 0 0)" }}
              >
                <img
                  src={dish.image}
                  alt={dishNames[i]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display text-base font-semibold leading-snug">
                    {dishNames[i]}
                  </h3>
                  <span className="text-primary font-bold text-sm shrink-0">
                    {dish.price}
                  </span>
                </div>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {dishDescs[i]}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-center">
          <Button
            data-ocid="menu.view_full.button"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-[oklch(0.09_0_0)] px-8 gold-hover"
          >
            {tx.menuBtn}
          </Button>
        </div>
      </div>
    </section>
  );
}

// ---- Gallery ----
function GallerySection() {
  const ref = useFadeIn() as React.RefObject<HTMLElement>;
  return (
    <section
      ref={ref as React.RefObject<HTMLSelectElement>}
      className="fade-in-section"
    >
      <div className="grid grid-cols-3">
        {[
          "/assets/generated/gallery-mezze.dim_800x600.jpg",
          "/assets/generated/gallery-bar.dim_800x600.jpg",
          "/assets/generated/dish-dessert.dim_800x600.jpg",
        ].map((src) => (
          <div
            key={src}
            className="gallery-item aspect-[4/3]"
            style={{ background: "oklch(0.13 0 0)" }}
          >
            <img
              src={src}
              alt="Gallery"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

// ---- Reservations ----
function ReservationsSection({ tx, lang }: { tx: typeof t.DE; lang: Lang }) {
  const ref = useFadeIn() as React.RefObject<HTMLElement>;
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const { actor: reserveActor } = useActor();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reserveActor) return;
    setStatus("loading");
    try {
      await reserveActor.submitReservation(
        form.name,
        form.date,
        form.time,
        BigInt(form.guests),
        form.email,
      );
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      ref={ref as React.RefObject<HTMLSelectElement>}
      id="reservations"
      className="py-24 px-4 fade-in-section"
      style={{ background: "oklch(0.21 0.04 145)" }}
    >
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <div className="text-xs tracking-[0.25em] uppercase text-primary mb-3 font-semibold">
            Demo
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold">
            {tx.reserveHeading}
          </h2>
        </div>

        {status === "success" ? (
          <div
            data-ocid="reservations.success_state"
            className="text-center py-12"
          >
            <CheckCircle size={56} className="mx-auto mb-4 text-primary" />
            <p className="text-xl font-semibold text-primary font-display">
              {tx.reserveSuccess}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label className="text-muted-foreground text-sm">
                {tx.reserveName}
              </Label>
              <Input
                data-ocid="reservations.name.input"
                required
                value={form.name}
                onChange={(e) =>
                  setForm((p) => ({ ...p, name: e.target.value }))
                }
                className="bg-[oklch(0.14_0.02_145)] border-[oklch(0.30_0.03_145)] focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-muted-foreground text-sm">
                {tx.reserveEmail}
              </Label>
              <Input
                data-ocid="reservations.email.input"
                type="email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm((p) => ({ ...p, email: e.target.value }))
                }
                className="bg-[oklch(0.14_0.02_145)] border-[oklch(0.30_0.03_145)] focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-muted-foreground text-sm">
                {tx.reserveDate}
              </Label>
              <Input
                data-ocid="reservations.date.input"
                type="date"
                required
                value={form.date}
                onChange={(e) =>
                  setForm((p) => ({ ...p, date: e.target.value }))
                }
                className="bg-[oklch(0.14_0.02_145)] border-[oklch(0.30_0.03_145)] focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-muted-foreground text-sm">
                {tx.reserveTime}
              </Label>
              <Select
                value={form.time}
                onValueChange={(v) => setForm((p) => ({ ...p, time: v }))}
              >
                <SelectTrigger
                  data-ocid="reservations.time.select"
                  className="bg-[oklch(0.14_0.02_145)] border-[oklch(0.30_0.03_145)]"
                >
                  <SelectValue
                    placeholder={
                      lang === "DE" ? "Uhrzeit wählen" : "Select time"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      {slot}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-muted-foreground text-sm">
                {tx.reserveGuests}
              </Label>
              <Select
                value={form.guests}
                onValueChange={(v) => setForm((p) => ({ ...p, guests: v }))}
              >
                <SelectTrigger
                  data-ocid="reservations.guests.select"
                  className="bg-[oklch(0.14_0.02_145)] border-[oklch(0.30_0.03_145)]"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 10 }, (_, i) => String(i + 1)).map(
                    (n) => (
                      <SelectItem key={n} value={n}>
                        {n}{" "}
                        {lang === "DE"
                          ? Number(n) === 1
                            ? "Person"
                            : "Personen"
                          : Number(n) === 1
                            ? "Guest"
                            : "Guests"}
                      </SelectItem>
                    ),
                  )}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <Label className="text-muted-foreground text-sm">
                {tx.reserveMessage}
              </Label>
              <Textarea
                data-ocid="reservations.message.textarea"
                value={form.message}
                onChange={(e) =>
                  setForm((p) => ({ ...p, message: e.target.value }))
                }
                rows={3}
                className="bg-[oklch(0.14_0.02_145)] border-[oklch(0.30_0.03_145)] focus:border-primary resize-none"
              />
            </div>
            <div className="sm:col-span-2">
              <Button
                data-ocid="reservations.submit_button"
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-primary text-[oklch(0.09_0_0)] font-semibold hover:bg-[oklch(0.80_0.10_72)] py-3"
              >
                {status === "loading" ? (
                  <Loader2 className="animate-spin mr-2" size={16} />
                ) : null}
                {tx.reserveBtn}
              </Button>
              {status === "error" && (
                <p
                  data-ocid="reservations.error_state"
                  className="text-destructive text-sm mt-2 text-center"
                >
                  {lang === "DE"
                    ? "Fehler beim Senden. Bitte versuchen Sie es erneut."
                    : "Error sending. Please try again."}
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

// ---- Why Section ----
const whyIcons = ["🌐", "📅", "🔍", "📱"];

function WhySection({
  tx,
  scrollToContact,
}: { tx: typeof t.DE; scrollToContact: () => void }) {
  const ref = useFadeIn() as React.RefObject<HTMLElement>;
  const benefits = [
    { icon: whyIcons[0], title: tx.why1Title, desc: tx.why1Desc },
    { icon: whyIcons[1], title: tx.why2Title, desc: tx.why2Desc },
    { icon: whyIcons[2], title: tx.why3Title, desc: tx.why3Desc },
    { icon: whyIcons[3], title: tx.why4Title, desc: tx.why4Desc },
  ];

  return (
    <section
      ref={ref as React.RefObject<HTMLSelectElement>}
      id="why"
      className="py-24 px-4 fade-in-section"
      style={{ background: "oklch(0.11 0 0)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-4">
          <div className="text-xs tracking-[0.25em] uppercase text-primary mb-3 font-semibold">
            For Your Business
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 max-w-3xl mx-auto leading-tight">
            {tx.whyHeading}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {tx.whySub}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 mb-12">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              data-ocid={`why.benefit.item.${i + 1}`}
              className="bg-card border border-border rounded-xl p-6 flex flex-col gap-3"
              style={{ boxShadow: "0 4px 24px oklch(0 0 0 / 0.3)" }}
            >
              <div className="text-3xl">{b.icon}</div>
              <h3 className="font-display text-lg font-semibold text-primary">
                {b.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {b.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <Button
            data-ocid="why.demo.primary_button"
            onClick={scrollToContact}
            size="lg"
            className="bg-primary text-[oklch(0.09_0_0)] font-semibold hover:bg-[oklch(0.80_0.10_72)] px-10 text-base gap-2"
          >
            {tx.whyBtn}
            <ChevronRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
}

// ---- Contact / Lead Capture ----
function ContactSection({ tx }: { tx: typeof t.DE }) {
  const ref = useFadeIn() as React.RefObject<HTMLElement>;
  const [form, setForm] = useState({
    restaurantName: "",
    location: "",
    phone: "",
    whatsapp: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const { actor: contactActor } = useActor();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactActor) return;
    setStatus("loading");
    try {
      await contactActor.submitContactForm(
        `${form.restaurantName} | ${form.location}`,
        form.phone,
        form.whatsapp,
        form.message,
      );
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      ref={ref as React.RefObject<HTMLSelectElement>}
      id="contact-form"
      className="py-24 px-4 fade-in-section"
    >
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <div className="text-xs tracking-[0.25em] uppercase text-primary mb-3 font-semibold">
            Get Started
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4 leading-tight">
            {tx.contactHeading}
          </h2>
          <p className="text-muted-foreground text-lg">{tx.contactSub}</p>
        </div>

        {status === "success" ? (
          <div data-ocid="contact.success_state" className="text-center py-12">
            <CheckCircle size={64} className="mx-auto mb-5 text-primary" />
            <h3 className="font-display text-2xl font-bold text-primary">
              {tx.contactSuccess}
            </h3>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            data-ocid="contact.form"
            className="bg-card border border-border rounded-2xl p-8 grid sm:grid-cols-2 gap-5"
            style={{ boxShadow: "0 0 60px oklch(0.72 0.09 72 / 0.08)" }}
          >
            <div className="flex flex-col gap-1.5">
              <Label className="text-muted-foreground text-sm">
                {tx.contactRestaurant}
              </Label>
              <Input
                data-ocid="contact.restaurant.input"
                required
                value={form.restaurantName}
                onChange={(e) =>
                  setForm((p) => ({ ...p, restaurantName: e.target.value }))
                }
                placeholder={tx.contactRestaurant}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-muted-foreground text-sm">
                {tx.contactLocation}
              </Label>
              <Input
                data-ocid="contact.location.input"
                required
                value={form.location}
                onChange={(e) =>
                  setForm((p) => ({ ...p, location: e.target.value }))
                }
                placeholder="Berlin, Hamburg..."
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-muted-foreground text-sm">
                {tx.contactPhone}
              </Label>
              <Input
                data-ocid="contact.phone.input"
                type="tel"
                value={form.phone}
                onChange={(e) =>
                  setForm((p) => ({ ...p, phone: e.target.value }))
                }
                placeholder="+49 30..."
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-muted-foreground text-sm">
                {tx.contactWhatsApp}
              </Label>
              <Input
                data-ocid="contact.whatsapp.input"
                type="tel"
                value={form.whatsapp}
                onChange={(e) =>
                  setForm((p) => ({ ...p, whatsapp: e.target.value }))
                }
                placeholder="+49 170..."
              />
            </div>
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <Label className="text-muted-foreground text-sm">
                {tx.contactMessage}
              </Label>
              <Textarea
                data-ocid="contact.message.textarea"
                required
                value={form.message}
                onChange={(e) =>
                  setForm((p) => ({ ...p, message: e.target.value }))
                }
                rows={4}
                placeholder={tx.contactSub}
                className="resize-none"
              />
            </div>
            <div className="sm:col-span-2">
              <Button
                data-ocid="contact.submit_button"
                type="submit"
                disabled={status === "loading"}
                size="lg"
                className="w-full bg-primary text-[oklch(0.09_0_0)] font-bold hover:bg-[oklch(0.80_0.10_72)] text-base gap-2"
              >
                {status === "loading" ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : null}
                {tx.contactBtn}
                {status !== "loading" && <ChevronRight size={18} />}
              </Button>
              {status === "error" && (
                <p
                  data-ocid="contact.error_state"
                  className="text-destructive text-sm mt-2 text-center"
                >
                  Error sending. Please try again.
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

// ---- Footer ----
function FooterSection({
  tx,
  scrollToSection,
  scrollToContact,
}: {
  tx: typeof t.DE;
  scrollToSection: (id: string) => void;
  scrollToContact: () => void;
}) {
  return (
    <footer
      className="border-t border-border"
      style={{ background: "oklch(0.08 0 0)" }}
    >
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="font-display text-xl font-bold text-primary mb-1">
              Urban Bites Berlin
            </div>
            <div className="text-[10px] text-muted-foreground tracking-widest uppercase mb-4">
              {tx.demoSubtitle ?? "Demo Website"}
            </div>
            <p className="text-muted-foreground text-sm mb-4">
              {tx.footerAddress}
            </p>
            <p className="text-muted-foreground text-sm">{tx.footerPhone}</p>
            <p className="text-muted-foreground text-sm">{tx.footerEmail}</p>
            <div className="flex gap-3 mt-5">
              <button
                type="button"
                aria-label="Instagram"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <SiInstagram size={18} />
              </button>
              <button
                type="button"
                aria-label="Facebook"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <SiFacebook size={18} />
              </button>
              <button
                type="button"
                aria-label="Google"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <SiGoogle size={18} />
              </button>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-muted-foreground">
              {tx.footerLinks}
            </h4>
            <ul className="flex flex-col gap-2">
              {[
                { label: tx.navHome, action: () => scrollToSection("hero") },
                { label: tx.navMenu, action: () => scrollToSection("menu") },
                {
                  label: tx.navReservation,
                  action: () => scrollToSection("reservations"),
                },
                { label: tx.navContact, action: scrollToContact },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    data-ocid="footer.nav.link"
                    onClick={link.action}
                    className="text-muted-foreground hover:text-primary text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-muted-foreground">
              {tx.footerHours}
            </h4>
            <p className="text-muted-foreground text-sm mb-1">
              {tx.footerHours1}
            </p>
            <p className="text-muted-foreground text-sm">{tx.footerHours2}</p>
          </div>

          {/* CTA box */}
          <div
            className="rounded-xl p-6 flex flex-col gap-3"
            style={{
              background: "oklch(0.72 0.09 72 / 0.08)",
              border: "1px solid oklch(0.72 0.09 72 / 0.2)",
            }}
          >
            <h4 className="font-display text-lg font-bold text-primary leading-snug">
              {tx.demoBanner.replace(" →", "")}
            </h4>
            <Button
              data-ocid="footer.demo.primary_button"
              onClick={scrollToContact}
              size="sm"
              className="bg-primary text-[oklch(0.09_0_0)] font-semibold hover:bg-[oklch(0.80_0.10_72)] mt-1"
            >
              {tx.demoBannerBtn}
            </Button>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>
            © {new Date().getFullYear()} Urban Bites Berlin. Demo Website –
            Built by Your Agency
          </span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noreferrer"
            className="hover:text-primary transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
