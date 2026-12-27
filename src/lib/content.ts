// Felles fakta om gården. Sidetekstene ligger i hver side under src/app.

export const site = {
  name: "Myraunet Gård",
  tagline: "Selskapslokaler på Frosta",
  url: "https://myraunet.no",
  address: {
    street: "Kvamdalsvegen 355",
    postal: "7633",
    city: "Frosta",
    region: "Trøndelag",
  },
  phone: "952 84 333",
  phoneHref: "tel:+4795284333",
  email: "gustav@myraune.no",
  coordinates: { lat: 63.607981, lng: 10.799314 },
  drivers: "Hanne Askestad Myraune og Gustav Myraune",
  driversSince: "2013",
  olavsrosa: "https://www.olavsrosa.no/objektinfo.aspx?id=3272851",
  facebook: "https://www.facebook.com/121429851204034",
  mapLink: "https://www.google.com/maps?q=63.607981,10.799314",
} as const;

export const venues = [
  { slug: "gildesalen", name: "Gildesalen", lead: "Den store salen, med tømmervegger og runde stolper. 180 kvm, inntil 100 gjester." },
  { slug: "grisehuset", name: "Grisehuset", lead: "Det mindre lokalet, levert ferdig vasket. 80 kvm, ca. 35 gjester." },
] as const;

// Hovedmenyen. Alle sidene ligger i mobilmenyen og i bunnen av siden.
export const nav = [
  { href: "/lokaler", label: "Lokaler" },
  { href: "/bryllup", label: "Bryllup" },
  { href: "/selskap", label: "Selskap" },
  { href: "/foto-og-film", label: "Foto og film" },
  { href: "/priser", label: "Priser" },
  { href: "/historie", label: "Historie" },
  { href: "/kontakt", label: "Kontakt oss" },
];

// Alle sidene, til mobilmenyen, bunnen og sitemap.
export const allPages = [
  { href: "/bryllup", label: "Bryllup" },
  { href: "/selskap", label: "Selskap" },
  { href: "/foto-og-film", label: "Foto og film" },
  { href: "/lokaler", label: "Lokaler" },
  { href: "/priser", label: "Priser" },
  { href: "/galleri", label: "Galleri" },
  { href: "/historie", label: "Historie" },
  { href: "/familiebedriften", label: "Familien og RÅGO" },
  { href: "/i-avisa", label: "I avisa" },
  { href: "/overnatting", label: "Overnatting" },
  { href: "/kontakt", label: "Kontakt oss" },
];
