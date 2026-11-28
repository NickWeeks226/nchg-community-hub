import { ShieldCheck, FlaskConical, Building2, Factory, Landmark } from "lucide-react";

const TrustSignals = () => {
  const signals = [
    {
      icon: FlaskConical,
      title: "Validated with NPL",
      description: "Measurement methods developed and validated with the National Physical Laboratory.",
    },
    {
      icon: Factory,
      title: "Trials at the AMRC",
      description: "In-machine trials at the University of Sheffield's Advanced Manufacturing Research Centre.",
    },
    {
      icon: ShieldCheck,
      title: "Fraunhofer ILT-reviewed",
      description: "Qualification protocol reviewed by Fraunhofer ILT.",
    },
    {
      icon: Landmark,
      title: "Co-funded by Innovate UK",
      description: "Supported by the UK's innovation agency.",
    },
    {
      icon: Building2,
      title: "Companies House 16015518",
      description: "NCHG Limited is registered in England and Wales.",
    },
  ];

  return (
    <section id="trust" className="py-16 surface-gradient">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-8">
          {"Backed by"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {signals.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="border-t border-primary/30 pt-4">
                <Icon className="w-6 h-6 text-primary mb-3" />
                <h3 className="font-display text-foreground mb-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;
