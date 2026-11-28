// NCHG powder range. Edit stock status here when it changes:
// "in-stock" or "limited".

export type StockStatus = "in-stock" | "limited";

export type Translate = (en: string, de: string) => string;

export const getGrades = (tr: Translate) => [
  { name: "Grade 23", spec: "ASTM F3001", pro: false },
  { name: "Grade 23 Pro", spec: tr("Increased strength without compromising ductility", "Höhere Festigkeit ohne Einbußen bei der Duktilität"), pro: true },
  { name: "Grade 5", spec: "ASTM F2924", pro: false },
  { name: "Grade 5 Pro", spec: tr("Increased strength without compromising ductility", "Höhere Festigkeit ohne Einbußen bei der Duktilität"), pro: true },
];

export const getSizes = (tr: Translate) => [
  {
    range: "10–90 µm",
    use: tr("LPBF wide PSD", "LPBF, breite Partikelgrößenverteilung"),
    status: "in-stock" as StockStatus,
    title: tr("Lower cost, less waste", "Geringere Kosten, weniger Abfall"),
    text: tr(
      "More of every batch goes into your builds, cutting feedstock cost by up to 26% and shrinking your carbon footprint.",
      "Mehr von jeder Charge landet in Ihren Bauteilen: bis zu 26% geringere Feedstock-Kosten und ein kleinerer CO₂-Fußabdruck.",
    ),
  },
  {
    range: "10–53 µm",
    use: tr("LPBF standard", "LPBF Standard"),
    status: "limited" as StockStatus,
    title: tr("Drop-in replacement", "Direkter Ersatz"),
    text: tr(
      "A straight swap for your OEM-specified powder, with our technical team behind every order.",
      "Ein direkter Austausch für Ihr vom Hersteller spezifiziertes Pulver, mit unserem technischen Team hinter jeder Bestellung.",
    ),
  },
  {
    range: "45–106 µm",
    use: "EBM",
    status: "in-stock" as StockStatus,
    title: tr("Built for electron beam", "Für Elektronenstrahl gemacht"),
    text: tr(
      "All four grades, sized for EBM and made to ASTM F3001 or F2924.",
      "Alle vier Güten, für EBM gesiebt und nach ASTM F3001 oder F2924 hergestellt.",
    ),
  },
];

export const getProHeadlines = (tr: Translate) => [
  { value: "+12%", label: tr("Yield strength, horizontal", "Streckgrenze, horizontal") },
  { value: "+10%", label: tr("Tensile strength, horizontal", "Zugfestigkeit, horizontal") },
  { value: "17–19%", label: tr("Elongation held", "Bruchdehnung beibehalten") },
];

export const getPowderServices = (tr: Translate) => [
  {
    title: tr("Rapid feedstock validation", "Schnelle Feedstock-Validierung"),
    text: tr(
      "Qualify wider-PSD powder in 4–8 weeks, not 6–12 months, with our proprietary gas flow testing and portable tensile testing devices. Validated with NPL.",
      "Qualifizieren Sie Pulver mit breiterer Partikelgrößenverteilung in 4–8 Wochen statt 6–12 Monaten, mit unserer eigenen Gasstromprüfung und mobilen Zugprüfgeräten. Validiert mit dem NPL.",
    ),
  },
  {
    title: tr("Sieve loss recovery", "Rückgewinnung von Siebverlusten"),
    text: tr(
      "Recover in-specification powder that in-line sieving throws away. For NexusAM, we reclaimed 67% of the powder removed by their process.",
      "Gewinnen Sie spezifikationsgerechtes Pulver zurück, das beim Inline-Sieben verworfen wird. Für NexusAM haben wir 67% des aussortierten Pulvers zurückgewonnen.",
    ),
  },
  {
    title: tr("Consignment stocking", "Konsignationslager"),
    text: tr(
      "We hold your powder lot at our site and ship it to you within 48 hours, whenever you need it.",
      "Wir lagern Ihre Pulvercharge bei uns und liefern sie innerhalb von 48 Stunden, wann immer Sie sie brauchen.",
    ),
  },
  {
    title: tr("Support", "Support"),
    text: tr(
      "Technical support with every order, and one point of contact for everything from specification to delivery.",
      "Technischer Support bei jeder Bestellung und ein Ansprechpartner für alles von der Spezifikation bis zur Lieferung.",
    ),
  },
  {
    title: tr("Logistics", "Logistik"),
    text: tr(
      "We handle shipping and logistics end to end, so powder arrives when and where you need it.",
      "Wir übernehmen Versand und Logistik vollständig, damit das Pulver ankommt, wann und wo Sie es brauchen.",
    ),
  },
];

// Shown as a single line under the powder services.
export const getScrapLine = (tr: Translate) =>
  tr(
    "Also available: we route your end-of-life titanium scrap to the recycler in our network that pays the best value for it.",
    "Außerdem: Wir vermitteln Ihren Titanschrott an den Recycler in unserem Netzwerk, der den besten Preis zahlt.",
  );

export const downloads = {
  flyer: "/downloads/NCHG-product-flyer.pdf",
  proOnePager: "/downloads/NCHG-Grade-23-Pro-one-pager.pdf",
  amrcReport: "/NCHG-AMRC-Ti64-10-90-report.pdf",
};
