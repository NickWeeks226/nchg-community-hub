import { Helmet } from "react-helmet-async";
import Hero from "@/components/Hero";
import ProductsPreview from "@/components/ProductsPreview";
import Services from "@/components/Services";
import CaseStudy from "@/components/CaseStudy";
import TrustSignals from "@/components/TrustSignals";
import About from "@/components/About";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const Index = () => {
  const { tr } = useLanguage();
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>NCHG — Ti-6Al-4V powder and in-machine measurement for metal AM</title>
        <meta
          name="description"
          content="NCHG supplies qualified Ti-6Al-4V powder for LPBF and EBM, including the stronger Grade 23 Pro, and measures inside metal 3D printers independently of the machine maker."
        />
        <meta name="keywords" content="Ti-6Al-4V powder, Ti64, Grade 23 Pro, LPBF, EBM, gas flow measurement, metal additive manufacturing, UK titanium powder" />
        <link rel="canonical" href="https://nchg.co.uk/" />
        <meta property="og:title" content="NCHG — Better titanium powder. Proven in your machine." />
        <meta property="og:description" content="Qualified Ti-6Al-4V powder for LPBF and EBM, and independent in-machine measurement so you can change powder or process with confidence." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <main>
        <Hero />
        <ProductsPreview />
        <Services />
        <CaseStudy />
        <TrustSignals />
        <About />

        <section className="py-20 px-4 bg-primary text-primary-foreground">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              {tr("Four decades in metal powder. Let's talk.", "Vier Jahrzehnte Erfahrung mit Metallpulver. Sprechen wir.")}
            </h2>
            <p className="text-lg text-primary-foreground/85 mb-8 max-w-2xl mx-auto">
              {tr(
                "Whether you need powder, proof that a change works, or the root cause of a failed build, we'd like to hear from you.",
                "Ob Sie Pulver brauchen, den Nachweis, dass eine Änderung funktioniert, oder die Ursache eines fehlgeschlagenen Baujobs: Wir freuen uns auf Ihre Nachricht.",
              )}
            </p>
            <Button asChild variant="secondary" size="lg">
              <Link to="/contact">{tr("Get in touch", "Kontakt aufnehmen")}</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
