import { ShieldCheck, FlaskConical, Building2, Factory, Landmark } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const TrustSignals = () => {
  const { tr } = useLanguage();
  const signals = [
    {
      icon: FlaskConical,
      title: tr("Validated with NPL", "Validiert mit dem NPL"),
      description: tr("Measurement methods developed and validated with the National Physical Laboratory.", "Messverfahren, entwickelt und validiert mit dem National Physical Laboratory."),
    },
    {
      icon: Factory,
      title: tr("Trials at the AMRC", "Versuche am AMRC"),
      description: tr("In-machine trials at the University of Sheffield's Advanced Manufacturing Research Centre.", "Versuche in der Maschine am Advanced Manufacturing Research Centre der University of Sheffield."),
    },
    {
      icon: ShieldCheck,
      title: tr("Fraunhofer ILT-reviewed", "Von Fraunhofer ILT geprüft"),
      description: tr("Qualification protocol reviewed by Fraunhofer ILT.", "Qualifizierungsprotokoll vom Fraunhofer ILT geprüft."),
    },
    {
      icon: Landmark,
      title: tr("Co-funded by Innovate UK", "Kofinanziert von Innovate UK"),
      description: tr("Supported by the UK's innovation agency.", "Unterstützt von der britischen Innovationsagentur."),
    },
    {
      icon: Building2,
      title: "Companies House 16015518",
      description: tr("NCHG Limited is registered in England and Wales.", "NCHG Limited ist in England und Wales eingetragen."),
    },
  ];

  return (
    <section id="trust" className="py-16 surface-gradient">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-8">
          {tr("Backed by", "Unterstützt durch")}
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
