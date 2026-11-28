import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SlidersHorizontal, HeartPulse, SearchCheck, Wind, Ruler, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getPowderServices, getScrapLine } from "@/data/products";

const Services = () => {

  const devices = [
    {
      icon: Wind,
      title: "Multi-point gas flow sensor",
      text: "A calibrated sensor array that works inside the sealed machine and maps gas flow across the build plate.",
    },
    {
      icon: Ruler,
      title: "On-site tensile testing",
      text: "A validated method for testing tensile coupons on your site, so you don't wait weeks for a test house.",
    },
  ];

  const uses = [
    {
      n: "01",
      icon: SlidersHorizontal,
      title: "Optimise with confidence",
      text: "Changing powder, layer thickness or process parameters? We measure before and after, on your machine, to prove equivalence.",
    },
    {
      n: "02",
      icon: HeartPulse,
      title: "Check machine health",
      text: "Regular checks after maintenance or a filter change, tracked over time, so drift is caught before parts fail.",
    },
    {
      n: "03",
      icon: SearchCheck,
      title: "Find the root cause",
      text: "When builds fail, a flow map and tensile results from the same machine show whether the machine, the material or the process is at fault.",
    },
  ];

  const powderServices = getPowderServices();

  return (
    <section id="services" className="scroll-mt-16 py-20 surface-gradient">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">{"Measurement"}</p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
            {"We measure inside metal 3D printers"}
          </h2>
          <p className="text-lg text-foreground/80 leading-relaxed">
            {"When a build fails or a process changes, it is hard to tell whether the machine, the material or the process is responsible. We measure on your machine, independently of the machine maker, and deliver results in under a week rather than 8 to 12 weeks."}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {devices.map((d) => {
            const Icon = d.icon;
            return (
              <div key={d.title} className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-display text-foreground mb-1">{d.title}</h3>
                  <p className="text-foreground/75 leading-relaxed">{d.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {uses.map((u) => {
            const Icon = u.icon;
            return (
              <Card key={u.n} className="bg-card border-border h-full hover:shadow-elegant transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-display text-primary/40">{u.n}</span>
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-display text-foreground mb-2">{u.title}</h3>
                  <p className="text-foreground/75 leading-relaxed">{u.text}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="border-l-4 border-primary bg-card p-6 rounded-r-lg mb-16">
          <h3 className="text-lg font-display text-foreground mb-1">{"Independent of the machine maker"}</h3>
          <p className="text-foreground/75 leading-relaxed">
            {"Today the machine maker usually checks its own machine. We give you your own evidence, on any brand. You own the data, so you can challenge decisions and build lasting fixes."}
          </p>
        </div>

        <div className="mb-8 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">{"Powder services"}</p>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
            {"Getting powder qualified, recovered and optimised"}
          </h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 mb-6">
          {powderServices.map((s) => (
            <div key={s.title} className="border-t border-primary/30 pt-4">
              <h4 className="font-display text-lg text-foreground mb-1">{s.title}</h4>
              <p className="text-sm text-foreground/75 leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-foreground/70 mb-10">{getScrapLine()}</p>

        <Button asChild variant="default" size="lg" className="group">
          <Link to="/contact">
            {"Talk to us about your machines"}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default Services;
