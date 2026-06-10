import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Calendar, Compass, Sun, Moon, Star } from "lucide-react";
import { downloadKamiteICS } from "../lib/icsExport";
import { getCurrentKamiteYear } from "../lib/kamiteConverter";

export default function Landing() {
  const navigate = useNavigate();
  const currentKamiteYear = getCurrentKamiteYear();

  const handleGetStarted = () => {
    navigate("/agenda");
  };

  const handleDirectSync = () => {
    try {
      let events = [];
      try {
        const storedEvents = localStorage.getItem('kamite_events');
        if (storedEvents) events = JSON.parse(storedEvents);
      } catch (e) { console.error(e); }
      
      let enabledCelebrations = null;
      try {
        const storedCeleb = localStorage.getItem('enabledCelebrations');
        if (storedCeleb) enabledCelebrations = JSON.parse(storedCeleb);
      } catch (e) { console.error(e); }
      
      downloadKamiteICS(true, events, enabledCelebrations);
    } catch (error) {
      console.error("Direct sync error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url('/bg-landing.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-50 backdrop-blur-md bg-[#050505]/80 border-b border-white/5 px-6 py-4 md:px-12 flex-none">
          <nav
            className="flex items-center justify-between max-w-7xl mx-auto"
            aria-label="Navigation principale"
          >
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Kamit Agenda"
                className="w-10 h-10 object-contain drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]"
              />
              <span
                className="font-cinzel text-xl font-bold text-[#E0E0E0]"
                style={{ fontFamily: "Cinzel, serif" }}
              >
                Kamit Agenda
              </span>
            </div>
            <Button
              onClick={handleGetStarted}
              className="btn-outline-gold px-6 py-2"
              data-testid="header-login-btn"
            >
              Accéder à l'agenda
            </Button>
          </nav>
        </header>

        <main className="flex-grow">
          {/* Hero Section */}
          <section
            className="px-4 md:px-12 py-12 md:py-32"
            aria-labelledby="hero-title"
          >
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
              <div className="stagger-children text-center md:text-left">
                <p
                  className="text-[#D4AF37] uppercase tracking-[0.3em] text-sm mb-4"
                  aria-hidden="true"
                >
                  Calendrier Ancestral
                </p>
                <h1
                  id="hero-title"
                  className="text-3xl md:text-5xl lg:text-6xl font-bold text-[#E0E0E0] mb-6 leading-tight"
                  style={{ fontFamily: "Cinzel, serif" }}
                >
                  Synchronisez le Temps
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#fceda6] to-[#D4AF37]">
                    Grégorien & Kamite
                  </span>
                </h1>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] text-sm font-medium mb-8">
                  <Sun className="w-4 h-4" />
                  Année Kamite {currentKamiteYear}
                </div>
                <p className="text-[#A0A0A0] text-base md:text-lg mb-8 max-w-xl mx-auto md:mx-0">
                  Découvrez l'ancien calendrier égyptien de 365 jours. Nous
                  sommes actuellement en l'an{" "}
                  <span className="text-[#D4AF37] font-bold">{currentKamiteYear}</span> du
                  calendrier Kamite. Synchronisez vos événements avec Google
                  Agenda.
                </p>
                <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                  <Button
                    onClick={handleGetStarted}
                    className="btn-gold px-8 py-4 text-lg w-full sm:w-auto"
                    data-testid="hero-get-started-btn"
                  >
                    Accéder à l'agenda
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() =>
                      document
                        .getElementById("about")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="btn-outline-gold px-8 py-4 text-lg w-full sm:w-auto"
                    data-testid="hero-learn-more-btn"
                  >
                    En savoir plus
                  </Button>
                </div>
              </div>

              {/* Calendar Preview */}
              <div
                className="glass p-8 gold-border animate-slide-up"
                style={{ animationDelay: "0.3s" }}
              >
                <div className="text-center mb-6">
                  <p className="text-[#A0A0A0] text-sm uppercase tracking-wider mb-2">
                    Aujourd'hui
                  </p>
                  <h2
                    className="text-3xl font-bold text-[#D4AF37]"
                    style={{ fontFamily: "Cinzel, serif" }}
                  >
                    An {currentKamiteYear}
                  </h2>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    {
                      name: "Akhet",
                      meaning: "Inondation",
                      color: "#1B4D89",
                      icon: Compass,
                    },
                    {
                      name: "Peret",
                      meaning: "Émergence",
                      color: "#2E8B57",
                      icon: Moon,
                    },
                    {
                      name: "Shemu",
                      meaning: "Moisson",
                      color: "#C04000",
                      icon: Sun,
                    },
                  ].map((season) => (
                    <div
                      key={season.name}
                      className="p-4 text-center rounded-2xl transition-transform duration-300 hover:-translate-y-1"
                      style={{
                        backgroundColor: `${season.color}15`,
                        border: `1px solid ${season.color}30`,
                        boxShadow: `0 4px 20px ${season.color}10`,
                      }}
                    >
                      <season.icon
                        className="w-6 h-6 mx-auto mb-2"
                        style={{ color: season.color }}
                        aria-hidden="true"
                      />
                      <p
                        className="text-[#E0E0E0] font-semibold"
                        style={{ fontFamily: "Cinzel, serif" }}
                      >
                        {season.name}
                      </p>
                      <p className="text-[#A0A0A0] text-xs">{season.meaning}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* About Section */}
          <section
            id="about"
            className="px-6 md:px-12 py-20 bg-[#0A0A0A]"
            aria-labelledby="about-title"
          >
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2
                  id="about-title"
                  className="text-3xl md:text-4xl font-bold text-[#E0E0E0] mb-4"
                  style={{ fontFamily: "Cinzel, serif" }}
                >
                  Le Calendrier <span className="text-[#D4AF37]">Kamite</span>
                </h2>
                <p className="text-[#A0A0A0] max-w-2xl mx-auto">
                  Le calendrier de l'Égypte antique, utilisé depuis plus de 5000
                  ans, est l'un des plus anciens systèmes de mesure du temps de
                  l'humanité.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    icon: Calendar,
                    title: "365 Jours",
                    description: "12 mois de 30 jours + 5 jours épagomènes",
                  },
                  {
                    icon: Sun,
                    title: "3 Saisons",
                    description:
                      "Akhet, Peret et Shemu suivent le cycle du Nil",
                  },
                  {
                    icon: Star,
                    title: "Nouvel An",
                    description:
                      "19 Juillet - lever héliaque de Sirius (Sopdet)",
                  },
                  {
                    icon: Compass,
                    title: "Synchronisation",
                    description: "Importez et gérez vos agendas locaux en toute simplicité",
                  },
                ].map((feature, index) => (
                  <div
                    key={feature.title}
                    className="bg-[#121212]/80 backdrop-blur-sm p-6 rounded-2xl border border-white/5 group hover:border-[#D4AF37]/30 hover:shadow-[0_8px_30px_rgba(212,175,55,0.1)] transition-all duration-300 relative overflow-hidden"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <feature.icon
                      className="w-10 h-10 text-[#D4AF37] mb-4 group-hover:scale-110 transition-transform duration-300"
                      aria-hidden="true"
                    />
                    <h3
                      className="text-[#E0E0E0] text-xl font-semibold mb-2"
                      style={{ fontFamily: "Cinzel, serif" }}
                    >
                      {feature.title}
                    </h3>
                    <p className="text-[#A0A0A0] text-sm">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Months Section */}
          <section
            className="px-6 md:px-12 py-20"
            aria-labelledby="months-title"
          >
            <div className="max-w-7xl mx-auto">
              <h2
                id="months-title"
                className="text-3xl font-bold text-[#E0E0E0] mb-8 text-center"
                style={{ fontFamily: "Cinzel, serif" }}
              >
                Les 12 Mois <span className="text-[#D4AF37]">Kamite</span>
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {[
                  { name: "Thot", season: "Akhet" },
                  { name: "Phaophi", season: "Akhet" },
                  { name: "Athyr", season: "Akhet" },
                  { name: "Khoiak", season: "Akhet" },
                  { name: "Tybi", season: "Peret" },
                  { name: "Mekhir", season: "Peret" },
                  { name: "Phamenoth", season: "Peret" },
                  { name: "Pharmouthi", season: "Peret" },
                  { name: "Pakhons", season: "Shemu" },
                  { name: "Payni", season: "Shemu" },
                  { name: "Epiphi", season: "Shemu" },
                  { name: "Mesorê", season: "Shemu" },
                ].map((month) => {
                  const seasonColors = {
                    Akhet: "#1B4D89",
                    Peret: "#2E8B57",
                    Shemu: "#C04000",
                  };
                  return (
                    <div
                      key={month.name}
                      className="p-4 text-center rounded-xl bg-[#121212]/60 backdrop-blur-sm border border-white/5 hover:border-[#D4AF37]/40 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(212,175,55,0.1)] transition-all duration-300 cursor-pointer"
                    >
                      <div
                        className="w-2 h-2 rounded-full mx-auto mb-2"
                        style={{ backgroundColor: seasonColors[month.season] }}
                      />
                      <p
                        className="text-[#E0E0E0] font-medium"
                        style={{ fontFamily: "Cinzel, serif" }}
                      >
                        {month.name}
                      </p>
                      <p className="text-[#505050] text-xs">{month.season}</p>
                    </div>
                  );
                })}
              </div>

              {/* Epagomenal Days */}
              <div className="mt-12 p-8 rounded-3xl bg-gradient-to-b from-[#121212]/80 to-[#0A0A0A] backdrop-blur-md border border-white/10 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-[#D4AF37]/5 pointer-events-none" />
                <h3
                  className="text-xl font-bold text-[#D4AF37] mb-4 text-center"
                  style={{ fontFamily: "Cinzel, serif" }}
                >
                  Les 5 Jours Épagomènes
                </h3>
                <p className="text-[#A0A0A0] text-center mb-4 text-sm">
                  Jours supplémentaires marquant la naissance des divinités de
                  la famille osirienne
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  {["Osiris", "Horus", "Set", "Isis", "Nephthys"].map(
                    (deity) => (
                      <div
                        key={deity}
                        className="px-6 py-2 rounded-full bg-[#121212] border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all duration-300 cursor-pointer"
                      >
                        <span
                          className="text-[#D4AF37]"
                          style={{ fontFamily: "Cinzel, serif" }}
                        >
                          {deity}
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section
            className="px-6 md:px-12 py-20 bg-[#0A0A0A]"
            aria-labelledby="cta-title"
          >
            <div className="max-w-3xl mx-auto text-center">
              <h2
                id="cta-title"
                className="text-3xl md:text-4xl font-bold text-[#E0E0E0] mb-6"
                style={{ fontFamily: "Cinzel, serif" }}
              >
                Prêt à voyager dans le temps ?
              </h2>
              <p className="text-[#A0A0A0] mb-8">
                Synchronisez directement l'agenda Kamite sur votre téléphone ou ordinateur. Cela ajoutera les Célébrations, les Événements marquants et les jours du calendrier Kamite (discrets et sans notifications) directement dans votre application d'agenda habituelle.
              </p>
              <Button
                onClick={handleDirectSync}
                className="btn-gold px-12 py-4 text-lg animate-pulse-gold flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(212,175,55,0.3)]"
                data-testid="cta-get-started-btn"
              >
                <Calendar className="w-5 h-5 mr-2" aria-hidden="true" />
                Synchroniser l'agenda
              </Button>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer
          className="px-6 md:px-12 py-8 border-t border-white/10 flex-none"
          role="contentinfo"
        >
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Kamit Agenda"
                className="w-8 h-8 rounded-lg shadow-[0_0_10px_rgba(212,175,55,0.2)] object-contain"
              />
              <span
                className="text-[#A0A0A0]"
                style={{ fontFamily: "Cinzel, serif" }}
              >
                Kamit Agenda
              </span>
            </div>
            <p className="text-[#767676] text-sm">
              © {new Date().getFullYear()} Kamit Agenda. Honorer le passé, vivre
              le présent.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
