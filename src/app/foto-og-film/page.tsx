import Bilde from "@/components/site/Bilde";
import Faq from "@/components/site/Faq";
import InquiryForm from "@/components/site/InquiryForm";
import Sidetopp from "@/components/site/Sidetopp";
import { meta } from "@/lib/seo";

export const metadata = meta({
  tittel: "Location til foto og film i Trøndelag",
  beskrivelse: "Lei Myraunet Gård på Frosta som location til reklamefilm, produktbilder og andre opptak. Røde gårdsbygninger, tømmervegger og tun, 70 minutter fra Trondheim.",
  sti: "/foto-og-film",
  bilde: "/bilder/tun-vinter.jpg",
  alt: "Tunet i snø med lysslynger",
});

const motiver = [
  { navn: "Røde gårdsbygninger", tekst: "Låve, fjøs og tun med klassisk trøndersk gårdsuttrykk.", src: "/bilder/tunet-sommer.jpg", alt: "Røde gårdsbygninger rundt tunet" },
  { navn: "Tømmer og stolper", tekst: "Gildesalen har tømmervegger og runde stolper, fint for varme interiørbilder.", src: "/bilder/gildesalen-sal.jpg", alt: "Tømmervegger og runde stolper i Gildesalen" },
  { navn: "Våningshuset", tekst: "Hvitt hus med steintrapp og hage.", src: "/bilder/hovedhuset-trapp.jpg", alt: "Steintrappen opp til det hvite våningshuset" },
  { navn: "Stabburet", tekst: "Gammelt rødt stabbur på tunet.", src: "/bilder/stabburet.jpg", alt: "Det røde stabburet" },
  { navn: "Vinter", tekst: "Snø på tunet gir et helt annet motiv enn sommeren.", src: "/bilder/vinter-kveld.jpg", alt: "Gården i snø ved blåtimen" },
  { navn: "Detaljer", tekst: "Langbord, tømmervegger og gamle materialer til produktbilder.", src: "/bilder/detalj-bord.jpg", alt: "Borddekking mot tømmervegg" },
];

export default function FotoOgFilmPage() {
  return (
    <>
      <Sidetopp
        sti="/foto-og-film"
        navn="Foto og film"
        tittel="Gården som location"
        tekst="Lei tunet, husene og lokalene til reklamefilm, produktbilder, photoshoots og andre opptak. Halv eller hel dag."
        bilde={{ src: "/bilder/tun-vinter.jpg", alt: "Tunet i snø med lysslynger" }}
      >
        <a className="btn" href="#foresporsel">Send forespørsel</a>
      </Sidetopp>
      <section className="paper reveal">
        <div className="wrap">
          <h2 className="over">Dette kan dere filme og fotografere</h2>
          <div className="motiv">
            {motiver.map((m) => (
              <div key={m.navn}>
                <div className="img"><Bilde src={m.src} alt={m.alt} sizes="(max-width:900px) 50vw, 33vw" /></div>
                <h3>{m.navn}</h3>
                <p>{m.tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap">
          <h2 className="over">Enkel leie for produksjoner</h2>
          <ul className="incl">
            <li><b>Halv eller hel dag</b><span>Pris etter avtale ut fra lengde, crew og hvilke rom dere trenger.</span></li>
            <li><b>Hele tunet</b><span>Ute, inne eller begge deler. Alt ligger samlet, så crewet slipper å flytte seg langt.</span></li>
            <li><b>Parkering</b><span>Plass til produksjonsbiler og crew.</span></li>
            <li><b>Innendørs</b><span>Gildesalen og Grisehuset kan brukes som sett eller base.</span></li>
            <li><b>Befaring</b><span>Ring oss, så avtaler vi en tid.</span></li>
            <li><b>Alle årstider</b><span>Sommer, høst og vinter gir ulike motiver.</span></li>
          </ul>
        </div>
      </section>
      <section className="paper reveal">
        <Faq
          tittel="Før dere booker"
          items={[
            { q: "Hva koster det?", a: "Prisen avtales ut fra hvor lenge dere er her, hvor stort crewet er og hvilke rom dere trenger. Send en forespørsel, så får dere pris." },
            { q: "Kan vi komme på befaring?", a: "Ja, ring oss så avtaler vi en tid." },
            { q: "Kan vi bruke gårdens navn og bygninger i reklame?", a: "Det avtaler vi i forkant av hver produksjon." },
            { q: "Hvor mange kan vi være?", a: "Det kommer an på oppsettet. Skriv hvor mange dere blir i forespørselen." },
          ]}
        />
      </section>
      <section id="foresporsel" className="todelt reveal">
        <div className="wrap">
          <div>
            <h2>Fortell om produksjonen</h2>
            <p>Vi svarer med pris og ledige dager. Dere kan også ringe 952 84 333.</p>
            <div className="img"><Bilde src="/img/raago-tun.jpg" alt="Tunet med våningshuset og det røde fjøset" /></div>
          </div>
          <InquiryForm kind="foto" />
        </div>
      </section>
    </>
  );
}
