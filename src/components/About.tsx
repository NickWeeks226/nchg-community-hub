import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useLanguage } from "@/contexts/LanguageContext";

// Leadership photos (480px WebP; shown in a 128px circle)
const claudiaImg = "/leadership/claudia-weeks.webp";
const nickImg = "/leadership/nick-weeks.webp";
// Partner logos
const nplLogo = "/partners/npl.png";
const powderloopLogo = "/partners/powderloop.png";
const rotidebLogo = "/partners/rotideb.png";
const henryRoyceLogo = "/partners/henry-royce.png";
const partnerLogo = "/partners/partner.png";
// Customer logos
const athertonLogo = "/customers/Atherton.png";
const atomikLogo = "/customers/atomik.png";
const baeLogo = "/customers/BAE.png";
const carpenterLogo = "/customers/carpenter.png";
const metalysisLogo = "/customers/metalysis.png";
const sheffieldLogo = "/customers/UoS.png";

const About = () => {
  const { t, tr } = useLanguage();
  
  const leadership = [
    {
      name: "Nick Weeks",
      role: tr("Founder and Managing Director", "Gründer und Geschäftsführer"),
      image: nickImg,
      description: tr(
        "20 years in aerospace and metal AM: 11 years at Rolls-Royce, technical director at LPW Technology, site director at Carpenter Additive and COO at Wayland Additive.",
        "20 Jahre in Luft- und Raumfahrt und metallischer AM: 11 Jahre bei Rolls-Royce, Technischer Direktor bei LPW Technology, Standortleiter bei Carpenter Additive und COO bei Wayland Additive."),
    },
    {
      name: "Dr Joseph Oluleke",
      role: tr("Advisor", "Berater"),
      image: "",
      description: tr(
        "PhD in titanium. Former technical leader at Carpenter Additive and LPW Technology.",
        "Promotion im Bereich Titan. Ehemaliger technischer Leiter bei Carpenter Additive und LPW Technology."),
    },
    {
      name: "Claudia Weeks",
      role: tr("Director", "Geschäftsführerin"),
      image: claudiaImg,
      description: tr(
        "Claudia leads brand, stakeholder engagement and partnerships at NCHG, connecting customers, partners and industry bodies across UK advanced manufacturing.",
        "Claudia verantwortet Marke, Stakeholder-Beziehungen und Partnerschaften bei NCHG und vernetzt Kunden, Partner und Branchenverbände in der britischen fortschrittlichen Fertigung."),
    },
    {
      name: "Jemma Carpenter",
      role: tr("Business Development Manager", "Business Development Managerin"),
      image: "/leadership/jemma-carpenter.webp",
      description: tr(
        "Jemma brings seven years of commercial additive manufacturing experience from Carpenter Additive, with direct relationships across the UK titanium AM customer base. She leads NCHG's sales strategy, market research, and customer engagement.",
        "Jemma bringt sieben Jahre kaufmännische Erfahrung in der additiven Fertigung von Carpenter Additive mit und pflegt direkte Beziehungen zum britischen Titan-AM-Kundenstamm. Sie leitet Vertriebsstrategie, Marktforschung und Kundenbetreuung bei NCHG."),
    },
    {
      name: "Jon Poole",
      role: tr("Field Engineer", "Außendienstingenieur"),
      image: "/leadership/jon-poole.webp",
      description: tr(
        "Metal AM operations experience at AtomikAM. Jon delivers NCHG's surveys and tests on site: gas flow mapping, tensile testing and powder recovery.",
        "Erfahrung im Metall-AM-Betrieb bei AtomikAM. Jon führt die Vor-Ort-Messungen und -Prüfungen von NCHG durch: Gasstrom-Messung, Zugversuche und Pulverrückgewinnung."),
    },
    {
      name: "Mark Agent",
      role: tr("Mechanical Engineer", "Maschinenbauingenieur"),
      image: "",
      description: tr(
        "Designed and built NCHG's gas flow kit. Loughborough University engineering student.",
        "Hat das Gasstrom-Messsystem von NCHG entwickelt und gebaut. Ingenieurstudent an der Loughborough University."),
    },
  ];

  const teamStats = [
    { value: "50+", label: tr("years of combined additive manufacturing experience", "Jahre gemeinsame Erfahrung in der additiven Fertigung") },
    { value: "40+", label: tr("years in metal powder", "Jahre Erfahrung mit Metallpulver") },
  ];

  const partners = [
    {
      name: "NPL",
      logo: nplLogo
    },
    {
      name: "Powderloop",
      logo: powderloopLogo
    },
    {
      name: "Rotideb Company Limited",
      logo: rotidebLogo
    },
    {
      name: "Henry Royce Institute",
      logo: henryRoyceLogo
    },
    {
      name: "Partner",
      logo: partnerLogo
    }
  ];

  const customers = [
    {
      name: "Atherton Bikes",
      logo: athertonLogo
    },
    {
      name: "Atomik", 
      logo: atomikLogo
    },
    {
      name: "BAE Systems",
      logo: baeLogo
    },
    {
      name: "Carpenter Additive",
      logo: carpenterLogo
    },
    {
      name: "Metalysis",
      logo: metalysisLogo
    },
    {
      name: "University of Sheffield",
      logo: sheffieldLogo
    }
  ];

  return (
    <section id="about" className="py-20 surface-gradient">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Leadership Team */}
        <div id="team" className="scroll-mt-24 text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">{tr("The team", "Das Team")}</h2>
          <p className="text-xl text-foreground/90 max-w-3xl mx-auto mb-8 leading-relaxed">
            {tr("Decades of metal AM and powder experience, plus engineers who build and deliver the kit.", "Jahrzehntelange Erfahrung mit Metall-AM und Pulver, dazu Ingenieure, die das Messsystem bauen und einsetzen.")}
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 sm:gap-16 mb-12">
            {teamStats.map((s) => (
              <div key={s.value}>
                <div className="text-4xl font-display text-primary">{s.value}</div>
                <div className="text-sm text-muted-foreground max-w-[14rem] mx-auto">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {leadership.map((person) => (
              <Card key={person.name} className="hover-lift bg-card/80 backdrop-blur-sm border-primary/20">
                <CardHeader className="text-center pb-4">
                  <Avatar className="w-32 h-32 mx-auto mb-4 ring-4 ring-primary/20">
                    {person.image && <AvatarImage
                      src={person.image}
                      alt={`${person.name}, ${person.role} at NCHG Limited`}
                      className={`object-cover grayscale ${person.name === "Jon Poole" ? "object-[50%_15%] scale-[1.45] origin-[50%_22%]" : person.name === "Nick Weeks" ? "scale-[1.35] origin-[50%_8%]" : person.name === "Jemma Carpenter" ? "object-[50%_0%] scale-[1.5] origin-[38%_12%]" : ""}`}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        const img = e.currentTarget as HTMLImageElement;
                        console.warn(`Leadership image failed to load for ${person.name}:`, img.src);
                        img.onerror = null; img.src = person.name === "Claudia Weeks" ? "/leadership/claudia.svg" : "/placeholder.svg";
                      }}
                    />}
                    <AvatarFallback className="text-3xl font-display bg-gradient-primary text-primary-foreground">
                      {person.name.replace(/^Dr /, "").split(" ").map((w) => w[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <CardTitle className="text-2xl mb-1">{person.name}</CardTitle>
                  <p className="text-primary font-medium">{person.role}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80 text-center leading-relaxed">
                    {person.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Partners Section */}
        <div className="text-center mb-16">
          <h3 className="text-2xl font-display font-semibold text-foreground mb-8">{t('about.partners')}</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {partners.map((partner, index) => (
              <Card key={index} className="hover-lift bg-card/60 backdrop-blur-sm border-primary/10 p-4 flex items-center justify-center min-h-[120px]">
                <img 
                  src={partner.logo} 
                  alt={`${partner.name} logo`}
                  className="max-w-full max-h-20 object-contain filter transition-all duration-300 hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    const img = e.currentTarget as HTMLImageElement;
                    console.warn("Partner logo failed to load:", img.src);
                    img.src = "/placeholder.svg";
                  }}
                />
              </Card>
            ))}
          </div>
        </div>

        {/* Customers Section */}
        <div className="text-center">
          <h3 className="text-2xl font-display font-semibold text-foreground mb-8">{t('about.customers')}</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {customers.map((customer, index) => (
              <Card key={index} className="hover-lift bg-card/60 backdrop-blur-sm border-primary/10 p-4 flex items-center justify-center min-h-[120px]">
                <img 
                  src={customer.logo} 
                  alt={`${customer.name} logo`}
                  className="max-w-full max-h-20 object-contain filter transition-all duration-300 hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    const img = e.currentTarget as HTMLImageElement;
                    console.warn("Customer logo failed to load:", img.src);
                    img.src = "/placeholder.svg";
                  }}
                />
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;