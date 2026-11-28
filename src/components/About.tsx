import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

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
  
  const leadership = [
    {
      name: "Nick Weeks",
      role: "Founder and Managing Director",
      image: nickImg,
      description: "20 years in aerospace and metal AM: 11 years at Rolls-Royce, technical director at LPW Technology, site director at Carpenter Additive and COO at Wayland Additive.",
    },
    {
      name: "Dr Joseph Oluleke",
      role: "Technical Expert",
      image: "/leadership/joseph-oluleke.webp",
      description: "Chartered Engineer and materials scientist with a PhD in titanium and over a decade in advanced materials and additive manufacturing. Joseph was a technical leader at Carpenter Additive and LPW Technology, and founded Rotideb, which turns underused titanium into high-value material for aerospace and advanced manufacturing.",
    },
    {
      name: "Claudia Weeks",
      role: "Director",
      image: claudiaImg,
      description: "Claudia leads brand, stakeholder engagement and partnerships at NCHG, connecting customers, partners and industry bodies across UK advanced manufacturing.",
    },
    {
      name: "Jemma Carpenter",
      role: "Business Development Manager",
      image: "/leadership/jemma-carpenter.webp",
      description: "Jemma brings seven years of commercial additive manufacturing experience from Carpenter Additive, with direct relationships across the UK titanium AM customer base. She leads NCHG's sales strategy, market research, and customer engagement.",
    },
    {
      name: "Jon Poole",
      role: "Field Engineer",
      image: "/leadership/jon-poole.webp",
      description: "Metal AM operations experience at AtomikAM. Jon delivers NCHG's surveys and tests on site: gas flow mapping, tensile testing and powder recovery.",
    },
    {
      name: "Mark Agent",
      role: "Mechanical Engineer",
      image: "/leadership/mark-agent.webp",
      description: "Designed and built NCHG's gas flow kit. Loughborough University engineering student.",
    },
  ];

  const teamStats = [
    { value: "50+", label: "years of combined additive manufacturing experience" },
    { value: "40+", label: "years in metal powder" },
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
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">{"The team"}</h2>
          <p className="text-xl text-foreground/90 max-w-3xl mx-auto mb-8 leading-relaxed">
            {"Decades of metal AM and powder experience, plus engineers who build and deliver the kit."}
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
                      className={`object-cover grayscale ${person.name === "Jon Poole" ? "object-[50%_15%] scale-[1.45] origin-[50%_22%]" : person.name === "Nick Weeks" ? "scale-[1.35] origin-[50%_8%]" : person.name === "Jemma Carpenter" ? "object-[50%_0%] scale-[1.5] origin-[38%_12%]" : person.name === "Mark Agent" ? "scale-[1.15] origin-[50%_35%]" : ""}`}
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
          <h3 className="text-2xl font-display font-semibold text-foreground mb-8">{"Trusted Partners"}</h3>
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
          <h3 className="text-2xl font-display font-semibold text-foreground mb-8">{"Valued Customers"}</h3>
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