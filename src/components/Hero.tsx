import { Button } from "@/components/ui/button";
import { ArrowRight, Package, Gauge } from "lucide-react";
import heroImage from "@/assets/hero-titanium.webp";
import { Link } from "react-router-dom";

const Hero = () => {

  const paths = [
    {
      icon: Package,
      eyebrow: "Powder",
      title: "Qualified Ti-6Al-4V for LPBF and EBM",
      text: "Grade 5 and Grade 23, plus our stronger Pro grades, from a supply chain free of non-aligned state actors.",
      cta: "See the powder range",
      href: "/products",
    },
    {
      icon: Gauge,
      eyebrow: "Measurement",
      title: "Evidence from inside your machine",
      text: "In-machine gas flow mapping and on-site tensile testing, independent of the machine maker. Results in under a week.",
      cta: "How we measure",
      href: "/#services",
    },
  ];

  return (
    <section id="home" className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Titanium powder for laser powder bed fusion additive manufacturing"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/90 to-background/70"></div>
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="max-w-4xl">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">
            {"Resilient. Sustainable. British."}
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6 leading-tight">
            {"Better titanium powder. Proven in your machine."}
          </h1>

          <p className="text-xl sm:text-2xl text-foreground/90 mb-10 max-w-3xl leading-relaxed">
            {"NCHG supplies qualified Ti-6Al-4V powder for metal additive manufacturing, and measures inside your metal 3D printer so you can change powder or process with confidence."}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mb-10">
          {paths.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.href} className="bg-card/90 backdrop-blur-sm border border-primary/15 rounded-lg p-6 shadow-card flex flex-col">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <span className="text-sm uppercase tracking-[0.15em] text-primary">{p.eyebrow}</span>
                </div>
                <h2 className="text-xl font-display text-foreground mb-2">{p.title}</h2>
                <p className="text-foreground/80 mb-5 leading-relaxed flex-1">{p.text}</p>
                <Button asChild variant="default" className="group self-start">
                  <Link to={p.href}>
                    {p.cta}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-3 text-foreground font-medium">
          <span>{"Four decades in metal powder"}</span>
          <span>{"Up to 26% lower feedstock cost"}</span>
          <span>{"Co-funded by Innovate UK"}</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
