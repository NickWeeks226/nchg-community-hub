import type { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Download, FileText } from "lucide-react";
import Footer from "@/components/Footer";
import StockBadge from "@/components/StockBadge";
import { useDownload } from "@/components/DownloadGate";
import { Button } from "@/components/ui/button";
import { getGrades, getSizes, getProHeadlines, getPowderServices, getScrapLine, downloads } from "@/data/products";

const SectionTitle = ({ n, children }: { n: string; children: ReactNode }) => (
  <h2 className="text-3xl sm:text-4xl font-display text-foreground mb-8">
    <span className="text-primary/50 mr-2">{n}.</span>
    {children}
  </h2>
);

const Products = () => {
  const { requestDownload } = useDownload();
  const grades = getGrades();
  const sizes = getSizes();
  const pro = getProHeadlines();
  const services = getPowderServices();

  const proPoints = [
    {
      tag: "Aluminium · Vanadium",
      title: "More strength",
      text: "Both at the top of the band, adding solid-solution strength to the alpha and beta phases.",
    },
    {
      tag: "Oxygen · Nitrogen",
      title: "Ductility kept",
      text: "Held at extra-low-interstitial levels, avoiding the embrittlement they bring.",
    },
    {
      tag: "LPBF · EBM · HIP",
      title: "Chemistry, not process",
      text: "Build heat or HIP lowers strength in any grade. The Pro gain comes from the alloy, so it carries through.",
    },
  ];

  const files = [
    { item: downloads.flyer, title: "Product flyer", text: "The Ti-6Al-4V range and services on one page." },
    { item: downloads.proOnePager, title: "Grade 23 Pro one-pager", text: "Chemistry and head-to-head test results against Grade 23." },
    { item: downloads.amrcReport, title: "AMRC Ti64 10–90 µm report", text: "Independent build and test results for wide-PSD powder." },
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
              {"Resilient."}<br />
              {"Sustainable."}<br />
              {"British."}
            </h1>
            <p className="text-lg sm:text-xl text-primary-foreground/90 leading-relaxed lg:text-right">
              {"Qualified Ti-6Al-4V powder for LPBF and EBM, from a supply chain free of non-aligned state actors, plus the services that get it qualified, recovered and optimised."}
            </p>
          </div>
        </section>

        {/* 01. Range */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <SectionTitle n="01">{"The Ti-6Al-4V range"}</SectionTitle>
            <div className="grid lg:grid-cols-[3fr_2fr] gap-10 mb-12">
              <div>
                <h3 className="text-sm uppercase tracking-[0.15em] text-muted-foreground mb-3">{"Chemistry"}</h3>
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
                <h3 className="text-sm uppercase tracking-[0.15em] text-muted-foreground mb-3">{"Size"}</h3>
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
            <SectionTitle n="02">{"Grade 23 Pro: stronger, still ductile"}</SectionTitle>
            <p className="text-lg text-foreground/80 max-w-3xl mb-10 leading-relaxed">
              {"Ti-6Al-4V Grade 23 with aluminium and vanadium at the top of the band: increased strength without compromising ductility, for LPBF and EBM."}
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
              {"Compared with Grade 23, tested head to head on production EBM machines (n = 3)."}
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

            <Button variant="default" size="lg" onClick={() => requestDownload(downloads.proOnePager)}>
              <Download className="w-4 h-4" />
              Full test data (PDF)
            </Button>
          </div>
        </section>

        {/* 03. Services */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <SectionTitle n="03">{"Services"}</SectionTitle>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              {services.map((s) => (
                <div key={s.title} className="border border-primary/40 rounded-lg p-6">
                  <h3 className="text-xl font-display text-foreground mb-2">{s.title}</h3>
                  <p className="text-foreground/75 leading-relaxed">{s.text}</p>
                </div>
              ))}
              <div className="bg-primary text-primary-foreground rounded-lg p-6">
                <h3 className="text-xl font-display mb-3">{"Why NCHG"}</h3>
                <ul className="space-y-1 text-primary-foreground/90">
                  <li>{"Technical support included"}</li>
                  <li>{"One point of contact"}</li>
                  <li>{"Logistics handled end to end"}</li>
                  <li>{"Lower-carbon, resilient supply"}</li>
                </ul>
              </div>
            </div>
            <p className="text-sm text-foreground/70 mb-6">{getScrapLine()}</p>
            <p className="text-foreground/80">
              {"We also measure inside metal 3D printers, independently of the machine maker."}{" "}
              <Link to="/#services" className="text-primary underline underline-offset-4 hover:no-underline">
                {"See our measurement services"}
              </Link>
            </p>
          </div>
        </section>

        {/* 04. Downloads */}
        <section className="py-20 px-4 surface-gradient">
          <div className="container mx-auto max-w-6xl">
            <SectionTitle n="04">{"Downloads"}</SectionTitle>
            <div className="grid md:grid-cols-3 gap-6">
              {files.map((f) => (
                <button
                  type="button"
                  key={f.item.key}
                  onClick={() => requestDownload(f.item)}
                  className="group text-left bg-card border border-border rounded-lg p-6 flex gap-4 items-start hover:shadow-elegant transition-shadow"
                >
                  <FileText className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <h3 className="font-display text-lg text-foreground group-hover:underline underline-offset-4">{f.title}</h3>
                    <p className="text-sm text-foreground/75">{f.text}</p>
                    <p className="text-xs text-muted-foreground mt-2">PDF</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-4 bg-primary text-primary-foreground">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl sm:text-4xl font-display mb-4">
              {"Four decades in metal powder. Let's talk."}
            </h2>
            <p className="text-lg text-primary-foreground/85 mb-8">
              {"Ask us about availability, pricing or your application."}
            </p>
            <Button asChild variant="secondary" size="lg" className="group">
              <Link to="/contact">
                {"Get in touch"}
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
