// NCHG powder range. Edit stock status here when it changes:
// "in-stock" or "limited".

export type StockStatus = "in-stock" | "limited";

export type Translate = (en: string, de: string) => string;

export const getGrades = () => [
  { name: "Grade 23", spec: "ASTM F3001", pro: false },
  { name: "Grade 23 Pro", spec: "Increased strength without compromising ductility", pro: true },
  { name: "Grade 5", spec: "ASTM F2924", pro: false },
  { name: "Grade 5 Pro", spec: "Increased strength without compromising ductility", pro: true },
];

export const getSizes = () => [
  {
    range: "10–90 µm",
    use: "LPBF wide PSD",
    status: "in-stock" as StockStatus,
    title: "Lower cost, less waste",
    text: "More of every batch goes into your builds, cutting feedstock cost by up to 26% and shrinking your carbon footprint.",
  },
  {
    range: "10–53 µm",
    use: "LPBF standard",
    status: "limited" as StockStatus,
    title: "Drop-in replacement",
    text: "A straight swap for your OEM-specified powder, with our technical team behind every order.",
  },
  {
    range: "45–106 µm",
    use: "EBM",
    status: "in-stock" as StockStatus,
    title: "Built for electron beam",
    text: "All four grades, sized for EBM and made to ASTM F3001 or F2924.",
  },
];

export const getProHeadlines = () => [
  { value: "+12%", label: "Yield strength, horizontal" },
  { value: "+10%", label: "Tensile strength, horizontal" },
  { value: "17–19%", label: "Elongation held" },
];

export const getPowderServices = () => [
  {
    title: "Rapid feedstock validation",
    text: "Qualify wider-PSD powder in 4–8 weeks, not 6–12 months, with our proprietary gas flow testing and portable tensile testing devices. Validated with NPL.",
  },
  {
    title: "Sieve loss recovery",
    text: "Recover in-specification powder that in-line sieving throws away. For NexusAM, we reclaimed 67% of the powder removed by their process.",
  },
  {
    title: "Consignment stocking",
    text: "We hold your powder lot at our site and ship it to you within 48 hours, whenever you need it.",
  },
  {
    title: "Support",
    text: "Technical support with every order, and one point of contact for everything from specification to delivery.",
  },
  {
    title: "Logistics",
    text: "We handle shipping and logistics end to end, so powder arrives when and where you need it.",
  },
];

// Shown as a single line under the powder services.
export const getScrapLine = () =>
  "Also available: we route your end-of-life titanium scrap to the recycler in our network that pays the best value for it.";

// Gated downloads. The key must match $FILES in public/api/download.php.
export const downloads = {
  flyer: { key: "flyer", label: "Product flyer" },
  proOnePager: { key: "grade-23-pro", label: "Grade 23 Pro one-pager" },
  amrcReport: { key: "amrc-report", label: "AMRC Ti64 10–90 µm report" },
} as const;

export type DownloadItem = (typeof downloads)[keyof typeof downloads];
