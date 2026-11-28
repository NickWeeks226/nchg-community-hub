import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SlidersHorizontal, HeartPulse, SearchCheck, Wind, Ruler, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { getPowderServices, getScrapLine } from "@/data/products";

const Services = () => {
  const { tr } = useLanguage();

  const devices = [
    {
      icon: Wind,
      title: tr("Multi-point gas flow sensor", "Mehrpunkt-Gasstromsensor"),
      text: tr(
        "A calibrated sensor array that works inside the sealed machine and maps gas flow across the build plate.",
        "Ein kalibriertes Sensorfeld, das in der geschlossenen Maschine arbeitet und den Gasstrom über der Bauplattform abbildet.",
      ),
    },
    {
      icon: Ruler,
      title: tr("On-site tensile testing", "Zugprüfung vor Ort"),
      text: tr(
        "A validated method for testing tensile coupons on your site, so you don't wait weeks for a test house.",
        "Ein validiertes Verfahren für Zugproben direkt bei Ihnen, ohne wochenlanges Warten auf ein Prüflabor.",
      ),
    },
  ];

  const uses = [
    {
      n: "01",
      icon: SlidersHorizontal,
      title: tr("Optimise with confidence", "Mit Sicherheit optimieren"),
      text: tr(
        "Changing powder, layer thickness or process parameters? We measure before and after, on your machine, to prove equivalence.",
        "Sie ändern Pulver, Schichtdicke oder Prozessparameter? Wir messen vorher und nachher an Ihrer Maschine und weisen die Gleichwertigkeit nach.",
      ),
    },
    {
      n: "02",
      icon: HeartPulse,
      title: tr("Check machine health", "Maschinenzustand prüfen"),
      text: tr(
        "Regular checks after maintenance or a filter change, tracked over time, so drift is caught before parts fail.",
        "Regelmäßige Prüfungen nach Wartung oder Filterwechsel, über die Zeit verfolgt, damit Abweichungen erkannt werden, bevor Bauteile versagen.",
      ),
    },
    {
      n: "03",
      icon: SearchCheck,
      title: tr("Find the root cause", "Die Ursache finden"),
      text: tr(
        "When builds fail, a flow map and tensile results from the same machine show whether the machine, the material or the process is at fault.",
        "Wenn Baujobs fehlschlagen, zeigen Gasstromkarte und Zugversuche aus derselben Maschine, ob Maschine, Material oder Prozess die Ursache ist.",
      ),
    },
  ];

  const powderServices = getPowderServices(tr);

  return (
    <section id="services" className="scroll-mt-16 py-20 surface-gradient">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">{tr("Measurement", "Messung")}</p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
            {tr("We measure inside metal 3D printers", "Wir messen in Metall-3D-Druckern")}
          </h2>
          <p className="text-lg text-foreground/80 leading-relaxed">
            {tr(
              "When a build fails or a process changes, it is hard to tell whether the machine, the material or the process is responsible. We measure on your machine, independently of the machine maker, and deliver results in under a week rather than 8 to 12 weeks.",
              "Wenn ein Baujob fehlschlägt oder sich ein Prozess ändert, ist schwer zu sagen, ob Maschine, Material oder Prozess verantwortlich sind. Wir messen an Ihrer Maschine, unabhängig vom Maschinenhersteller, und liefern Ergebnisse in weniger als einer Woche statt in 8 bis 12 Wochen.",
            )}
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
          <h3 className="text-lg font-display text-foreground mb-1">{tr("Independent of the machine maker", "Unabhängig vom Maschinenhersteller")}</h3>
          <p className="text-foreground/75 leading-relaxed">
            {tr(
              "Today the machine maker usually checks its own machine. We give you your own evidence, on any brand. You own the data, so you can challenge decisions and build lasting fixes.",
              "Heute prüft meist der Hersteller seine eigene Maschine. Wir liefern Ihnen eigene Messdaten, für jede Marke. Die Daten gehören Ihnen, damit Sie Entscheidungen hinterfragen und dauerhafte Lösungen schaffen können.",
            )}
          </p>
        </div>

        <div className="mb-8 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">{tr("Powder services", "Pulver-Services")}</p>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
            {tr("Getting powder qualified, recovered and optimised", "Pulver qualifizieren, zurückgewinnen und optimieren")}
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
        <p className="text-sm text-foreground/70 mb-10">{getScrapLine(tr)}</p>

        <Button asChild variant="default" size="lg" className="group">
          <Link to="/contact">
            {tr("Talk to us about your machines", "Sprechen Sie mit uns über Ihre Maschinen")}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default Services;
