import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import StockBadge from "@/components/StockBadge";
import { useLanguage } from "@/contexts/LanguageContext";
import { getGrades, getSizes, getProHeadlines, downloads } from "@/data/products";

const ProductsPreview = () => {
  const { tr } = useLanguage();
  const grades = getGrades(tr);
  const sizes = getSizes(tr);
  const pro = getProHeadlines(tr);

  return (
    <section id="products" className="scroll-mt-16 py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">{tr("Products", "Produkte")}</p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
            {tr("The Ti-6Al-4V range", "Das Ti-6Al-4V-Sortiment")}
          </h2>
          <p className="text-lg text-foreground/80 leading-relaxed">
            {tr(
              "Four grades in three sizes for LPBF and EBM, with technical support and logistics included on every order.",
              "Vier Güten in drei Korngrößen für LPBF und EBM, mit technischem Support und Logistik bei jeder Bestellung.",
            )}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 mb-12">
          <div>
            <h3 className="text-sm uppercase tracking-[0.15em] text-muted-foreground mb-3">{tr("Grades", "Güten")}</h3>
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
            <h3 className="text-sm uppercase tracking-[0.15em] text-muted-foreground mb-3">{tr("Sizes", "Korngrößen")}</h3>
            <ul className="border-t border-primary/30">
              {sizes.map((s) => (
                <li key={s.range} className="flex items-center justify-between gap-4 py-3 border-b border-primary/15">
                  <span className="font-display text-lg text-foreground w-28 shrink-0">{s.range}</span>
                  <span className="text-foreground/75 flex-1">{s.use}</span>
                  <StockBadge status={s.status} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-primary text-primary-foreground rounded-lg p-8 grid lg:grid-cols-[1.2fr_2fr] gap-8 items-center mb-10">
          <div>
            <p className="text-sm uppercase tracking-[0.15em] text-primary-foreground/70 mb-2">{tr("New", "Neu")}</p>
            <h3 className="text-2xl sm:text-3xl font-display mb-3">{tr("Grade 23 Pro: stronger, still ductile", "Grade 23 Pro: fester und trotzdem duktil")}</h3>
            <p className="text-primary-foreground/85 leading-relaxed">
              {tr(
                "Aluminium and vanadium at the top of the band for more strength, with oxygen and nitrogen held at extra-low-interstitial levels.",
                "Aluminium und Vanadium am oberen Ende der Spezifikation für mehr Festigkeit, Sauerstoff und Stickstoff auf ELI-Niveau.",
              )}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {pro.map((h) => (
              <div key={h.value} className="border-l border-primary-foreground/30 pl-4">
                <div className="text-3xl sm:text-4xl font-display">{h.value}</div>
                <div className="text-sm text-primary-foreground/80 mt-1">{h.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild variant="default" size="lg" className="group">
            <Link to="/products">
              {tr("See the full range and services", "Gesamtes Sortiment und Leistungen")}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={downloads.flyer} target="_blank" rel="noopener noreferrer">
              <Download className="w-4 h-4" />
              {tr("Product flyer (PDF)", "Produktflyer (PDF)")}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductsPreview;
