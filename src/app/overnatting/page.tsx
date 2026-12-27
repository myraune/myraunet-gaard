import Bilde from "@/components/site/Bilde";
import Sidetopp from "@/components/site/Sidetopp";
import { meta } from "@/lib/seo";

export const metadata = meta({
  tittel: "Overnatting på Frosta",
  beskrivelse: "Overnatting nær Myraunet Gård på Frosta: sjøbuer, hotell ved sjøen, leiligheter, hytter og gjestegård på Tautra. Med priser og lenker.",
  sti: "/overnatting",
  bilde: "/bilder/tunet-sommer.jpg",
  alt: "Tunet på Myraunet Gård en sommerdag",
});

const steder = [
  { navn: "Frosta Fjordbuer", type: "Sjøbuer", src: "/img/frosta-fjordbuer-1.jpg", tekst: "Drives av slekta vår. Seks sjøbuer ved fjorden og Mastua, 40 senger totalt.", pris: "Fra kr 1 250 per bu per natt", url: "https://frosta-fjordbuer.no/" },
  { navn: "Frosta Brygge", type: "Hotell", src: "/img/frosta-brygge-1.jpg", tekst: "Hotell ved sjøen med egen restaurant.", pris: "Fra kr 1 800 per rom per natt", url: "https://frostabrygge.no/hotell/" },
  { navn: "Hauganfjæra Camping", type: "Leiligheter", src: "/img/hauganfjara-1.jpg", tekst: "Fem leiligheter pusset opp i 2024, utsikt mot Trondheim.", pris: "Fra kr 990 per natt", url: "https://hauganfjara.no/leiligheter" },
  { navn: "Vågen Fjordbuer", type: "Hytter", src: "/img/vaagen-1.jpg", tekst: "Tre hytter ved sjøen og Snekkerbua med to soverom.", pris: "Se pris på hotell.no", url: "https://hotell.no/norge/frosta/hotell/vagen-fjordbuer-snekkerbua" },
  { navn: "Klostergården Tautra", type: "Gjestegård", src: "/img/klostergarden-1.jpg", tekst: "Rundt 30 senger i tre hus ute på Tautra. Frokost inkludert.", pris: "Pris på forespørsel", url: "https://klostergardentautra.no/nb/sov-hos-oss/" },
];

export default function OvernattingPage() {
  return (
    <>
      <Sidetopp
        sti="/overnatting"
        navn="Overnatting"
        tittel="Gjestene sover på Frosta"
        tekst="Gården har ikke egne senger. Frosta har hotell ved sjøen, leiligheter, sjøbuer og en gjestegård ute på Tautra."
      />
      <section className="tett">
        <div className="wrap">
          <div className="stay">
            {steder.map((s) => (
              <a key={s.navn} href={s.url} rel="noopener" target="_blank">
                <div className="img"><Bilde src={s.src} alt={s.navn} /></div>
                <h3>{s.navn}</h3>
                <p>{s.type}. {s.tekst}</p>
                <p className="pr">{s.pris}</p>
              </a>
            ))}
          </div>
          <p className="note">
            Prisene er fra stedenes egne sider, september 2026. Book direkte hos dem. Det finnes også hus og hytter på{" "}
            <a href="https://www.airbnb.com/frosta-municipality-norway/stays" rel="noopener" target="_blank">Airbnb</a> og hotell i Levanger og Stjørdal på{" "}
            <a href="https://www.booking.com/searchresults.html?ss=Frosta%2C+Norway" rel="noopener" target="_blank">Booking.com</a>.
          </p>
        </div>
      </section>
    </>
  );
}
