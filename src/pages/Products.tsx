import type { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Download, FileText } from "lucide-react";
import Footer from "@/components/Footer";
import StockBadge from "@/components/StockBadge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { getGrades, getSizes, getProHeadlines, getPowderServices, getScrapLine, downloads } from "@/data/products";

const SectionTitle = ({ n, children }: { n: string; children: ReactNode }) => (
  <h2 className="text-3xl sm:text-4xl font-display text-foreground mb-8">
    <span className="text-primary/50 mr-2">{n}.</span>
    {children}
  </h2>
);

const Products = () => {
  const { tr } = useLanguage();
  const grades = getGrades(tr);
  const sizes = getSizes(tr);
  const pro = getProHeadlines(tr);
  const services = getPowderServices(tr);

  const proPoints = [
    {
      tag: tr("Aluminium · Vanadium", "Aluminium · Vanadium"),
      title: tr("More strength", "Mehr Festigkeit"),
      text: tr(
        "Both at the top of the band, adding solid-solution strength to the alpha and beta phases.",
        "Beide am oberen Ende der Spezifikation, für zusätzliche Mischkristallverfestigung in Alpha- und Beta-Phase.",
      ),
    },
    {
      tag: tr("Oxygen · Nitrogen", "Sauerstoff · Stickstoff"),
      title: tr("Ductility kept", "Duktilität erhalten"),
      text: tr(
        "Held at extra-low-interstitial levels, avoiding the embrittlement they bring.",
        "Auf ELI-Niveau gehalten, um die damit verbundene Versprödung zu vermeiden.",
      ),
    },
    {
      tag: "LPBF · EBM · HIP",
      title: tr("Chemistry, not process", "Chemie, nicht Prozess"),
      text: tr(
        "Build heat or HIP lowers strength in any grade. The Pro gain comes from the alloy, so it carries through.",
        "Bauwärme oder HIP senken die Festigkeit jeder Güte. Der Pro-Vorteil kommt aus der Legierung und bleibt deshalb erhalten.",
      ),
    },
  ];

  const files = [
    { href: downloads.flyer, title: tr("Product flyer", "Produktflyer"), text: tr("The Ti-6Al-4V range and services on one page.", "Das Ti-6Al-4V-Sortiment und die Leistungen auf einer Seite.") },
    { href: downloads.proOnePager, title: tr("Grade 23 Pro one-pager", "Grade 23 Pro Datenblatt"), text: tr("Chemistry and head-to-head test results against Grade 23.", "Chemische Zusammensetzung und direkter Vergleich mit Grade 23.") },
    { href: downloads.amrcReport, title: tr("AMRC Ti64 10–90 µm report", "AMRC-Bericht Ti64 10–90 µm"), text: tr("Independent build and test results for wide-PSD powder.", "Unabhängige Bau- und Prüfergebnisse für Pulver mit breiter Verteilung.") },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Ti-6Al-4V powder for LPBF and EBM | NCHG Limited</title>
        <meta
          name="description"
          content="Grade 5, Grade 23 and the stronger Pro grades of Ti-6Al-4V powder in 10–53, 10–90 and 45–106 µm, plus feedstock validation, sieve loss recovery and consignment stocking."
        />
        <link rel="canonical" href="https://nchg.co.uk/products" />
        <meta property="og:title" content="Ti-6Al-4V powder for LPBF and EBM | NCHG Limited" />
        <meta property="og:description" content="Qualified Ti-6Al-4V powder from a resilient British supply chain, plus the services that get it qualified, recovered and optimised." />
      </Helmet>

      <main className="pt-16">
        <section className="hero-gradient text-primary-foreground py-20 px-4">
          <div className="container mx-auto max-w-6xl grid lg:grid-cols-2 gap-8 items-end">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display leading-tight">
              {tr("Resilient.", "Resilient.")}<br />
              {tr("Sustainable.", "Nachhaltig.")}<br />
              {tr("British.", "Britisch.")}
            </h1>
            <p className="text-lg sm:text-xl text-primary-foreground/90 leading-relaxed lg:text-right">
              {tr(
                "Qualified Ti-6Al-4V powder for LPBF and EBM, from a supply chain free of non-aligned state actors, plus the services that get it qualified, recovered and optimised.",
                "Qualifiziertes Ti-6Al-4V-Pulver für LPBF und EBM aus einer Lieferkette ohne nicht verbündete staatliche Akteure, dazu die Leistungen, mit denen es qualifiziert, zurückgewonnen und optimiert wird.",
              )}
            </p>
          </div>
        </section>

        {/* 01. Range */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <SectionTitle n="01">{tr("The Ti-6Al-4V range", "Das Ti-6Al-4V-Sortiment")}</SectionTitle>
            <div className="grid lg:grid-cols-[3fr_2fr] gap-10 mb-12">
              <div>
                <h3 className="text-sm uppercase tracking-[0.15em] text-muted-foreground mb-3">{tr("Chemistry", "Chemie")}</h3>
                <ul className="border-t border-primary/30">
                  {grades.map((g) => (
                    <li key={g.name} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-3 border-b border-primary/15">
                      <span className="font-display text-lg text-foreground sm:w-36 shrink-0">{g.name}</span>
                      <span className="text-foreground/75">{g.spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-[0.15em] text-muted-foreground mb-3">{tr("Size", "Korngröße")}</h3>
                <ul className="border-t border-primary/30">
                  {sizes.map((s) => (
                    <li key={s.range} className="flex items-center justify-between gap-4 py-3 border-b border-primary/15">
                      <span className="font-display text-lg text-foreground w-28 shrink-0">{s.range}</span>
                      <StockBadge status={s.status} />
                      <span className="text-foreground/75 text-right flex-1">{s.use}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {sizes.map((s) => (
                <div key={s.range} className="bg-primary text-primary-foreground rounded-lg p-6">
                  <p className="text-xs uppercase tracking-[0.15em] text-primary-foreground/70 mb-2">
                    {s.range} · {s.use}
                  </p>
                  <h3 className="text-xl font-display mb-2">{s.title}</h3>
                  <p className="text-primary-foreground/85 leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02. Grade 23 Pro */}
        <section id="grade-23-pro" className="scroll-mt-16 py-20 px-4 surface-gradient">
          <div className="container mx-auto max-w-6xl">
            <SectionTitle n="02">{tr("Grade 23 Pro: stronger, still ductile", "Grade 23 Pro: fester und trotzdem duktil")}</SectionTitle>
            <p className="text-lg text-foreground/80 max-w-3xl mb-10 leading-relaxed">
              {tr(
                "Ti-6Al-4V Grade 23 with aluminium and vanadium at the top of the band: increased strength without compromising ductility, for LPBF and EBM.",
                "Ti-6Al-4V Grade 23 mit Aluminium und Vanadium am oberen Ende der Spezifikation: höhere Festigkeit ohne Einbußen bei der Duktilität, für LPBF und EBM.",
              )}
            </p>

            <div className="grid grid-cols-3 gap-4 sm:gap-8 mb-4">
              {pro.map((h) => (
                <div key={h.value} className="border-l-2 border-primary pl-4">
                  <div className="text-3xl sm:text-5xl font-display text-primary">{h.value}</div>
                  <div className="text-sm text-foreground/75 mt-1">{h.label}</div>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mb-10">
              {tr("Compared with Grade 23, tested head to head on production EBM machines (n = 3).", "Im direkten Vergleich mit Grade 23 auf Serien-EBM-Maschinen geprüft (n = 3).")}
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {proPoints.map((p) => (
                <div key={p.title} className="bg-card border border-border rounded-lg p-6">
                  <p className="text-xs uppercase tracking-[0.15em] text-primary mb-2">{p.tag}</p>
                  <h3 className="text-xl font-display text-foreground mb-2">{p.title}</h3>
                  <p className="text-foreground/75 leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>

            <Button asChild variant="default" size="lg">
              <a href={downloads.proOnePager} target="_blank" rel="noopener noreferrer">
                <Download className="w-4 h-4" />
                {tr("Full test data (PDF)", "Vollständige Prüfdaten (PDF)")}
              </a>
            </Button>
          </div>
        </section>

        {/* 03. Services */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <SectionTitle n="03">{tr("Services", "Leistungen")}</SectionTitle>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              {services.map((s) => (
                <div key={s.title} className="border border-primary/40 rounded-lg p-6">
                  <h3 className="text-xl font-display text-foreground mb-2">{s.title}</h3>
                  <p className="text-foreground/75 leading-relaxed">{s.text}</p>
                </div>
              ))}
              <div className="bg-primary text-primary-foreground rounded-lg p-6">
                <h3 className="text-xl font-display mb-3">{tr("Why NCHG", "Warum NCHG")}</h3>
                <ul className="space-y-1 text-primary-foreground/90">
                  <li>{tr("Technical support included", "Technischer Support inklusive")}</li>
                  <li>{tr("One point of contact", "Ein Ansprechpartner")}</li>
                  <li>{tr("Logistics handled end to end", "Logistik komplett übernommen")}</li>
                  <li>{tr("Lower-carbon, resilient supply", "CO₂-ärmere, resiliente Versorgung")}</li>
                </ul>
              </div>
            </div>
            <p className="text-sm text-foreground/70 mb-6">{getScrapLine(tr)}</p>
            <p className="text-foreground/80">
              {tr("We also measure inside metal 3D printers, independently of the machine maker.", "Außerdem messen wir in Metall-3D-Druckern, unabhängig vom Maschinenhersteller.")}{" "}
              <Link to="/#services" className="text-primary underline underline-offset-4 hover:no-underline">
                {tr("See our measurement services", "Zu unseren Messleistungen")}
              </Link>
            </p>
          </div>
        </section>

        {/* 04. Downloads */}
        <section className="py-20 px-4 surface-gradient">
          <div className="container mx-auto max-w-6xl">
            <SectionTitle n="04">{tr("Downloads", "Downloads")}</SectionTitle>
            <div className="grid md:grid-cols-3 gap-6">
              {files.map((f) => (
                <a
                  key={f.href}
                  href={f.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-card border border-border rounded-lg p-6 flex gap-4 items-start hover:shadow-elegant transition-shadow"
                >
                  <FileText className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <h3 className="font-display text-lg text-foreground group-hover:underline underline-offset-4">{f.title}</h3>
                    <p className="text-sm text-foreground/75">{f.text}</p>
                    <p className="text-xs text-muted-foreground mt-2">PDF</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-4 bg-primary text-primary-foreground">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl sm:text-4xl font-display mb-4">
              {tr("Four decades in metal powder. Let's talk.", "Vier Jahrzehnte Erfahrung mit Metallpulver. Sprechen wir.")}
            </h2>
            <p className="text-lg text-primary-foreground/85 mb-8">
              {tr("Ask us about availability, pricing or your application.", "Fragen Sie uns nach Verfügbarkeit, Preisen oder Ihrer Anwendung.")}
            </p>
            <Button asChild variant="secondary" size="lg" className="group">
              <Link to="/contact">
                {tr("Get in touch", "Kontakt aufnehmen")}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Products;
