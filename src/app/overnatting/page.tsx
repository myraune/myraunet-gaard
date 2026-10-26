import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Overnatting",
  description: "Gården har ikke egne senger. Overnatting på Frosta: sjøbuer, hotell, leiligheter og gjestegård i nærheten av Myraunet Gård.",
  alternates: { canonical: "/overnatting" },
};

export default function OvernattingPage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="top">
            <div>
              <p className="eyebrow">Overnatting</p>
              <h1>Gjestene sover på Frosta</h1>
            </div>
            <div className="side">
              <p>
                Gården har ikke egne senger. Frosta har hotell ved sjøen, leiligheter, sjøbuer og en gjestegård ute på Tautra.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="reveal" style={{ paddingTop: "clamp(40px,5vw,60px)" }}>
        <div className="wrap">
          <div className="stay">
            <div>
              <div className="img">
                <img src="/img/frosta-fjordbuer-1.jpg" alt="Frosta Fjordbuer" loading="lazy" />
              </div>
              <span className="t">Sjøbuer</span>
              <h3>Frosta Fjordbuer</h3>
              <p>Drives av slekta vår. Seks sjøbuer ved fjorden og Mastua, 40 senger totalt.</p>
              <p className="pr">Fra kr 1 250 per bu per natt</p>
              <a className="l" href="https://frosta-fjordbuer.no/" rel="noopener" target="_blank">
                Til Frosta Fjordbuer
              </a>
            </div>
            <div>
              <div className="img">
                <img src="/img/frosta-brygge-1.jpg" alt="Frosta Brygge" loading="lazy" />
              </div>
              <span className="t">Hotell</span>
              <h3>Frosta Brygge</h3>
              <p>Hotell ved sjøen med egen restaurant.</p>
              <p className="pr">Fra kr 1 800 per rom per natt</p>
              <a className="l" href="https://frostabrygge.no/hotell/" rel="noopener" target="_blank">
                Til Frosta Brygge
              </a>
            </div>
            <div>
              <div className="img">
                <img src="/img/hauganfjara-1.jpg" alt="Hauganfjæra Camping" loading="lazy" />
              </div>
              <span className="t">Leiligheter</span>
              <h3>Hauganfjæra Camping</h3>
              <p>Fem leiligheter pusset opp i 2024, utsikt mot Trondheim.</p>
              <p className="pr">Fra kr 990 per natt</p>
              <a className="l" href="https://hauganfjara.no/leiligheter" rel="noopener" target="_blank">
                Til Hauganfjæra Camping
              </a>
            </div>
            <div>
              <div className="img">
                <img src="/img/vaagen-1.jpg" alt="Vågen Fjordbuer" loading="lazy" />
              </div>
              <span className="t">Hytter</span>
              <h3>Vågen Fjordbuer</h3>
              <p>Tre hytter ved sjøen og Snekkerbua med to soverom.</p>
              <p className="pr">Se hotell.no</p>
              <a className="l" href="https://hotell.no/norge/frosta/hotell/vagen-fjordbuer-snekkerbua" rel="noopener" target="_blank">
                Til Vågen Fjordbuer
              </a>
            </div>
            <div>
              <div className="img">
                <img src="/img/klostergarden-1.jpg" alt="Klostergården Tautra" loading="lazy" />
              </div>
              <span className="t">Gjestegård</span>
              <h3>Klostergården Tautra</h3>
              <p>Rundt 30 senger i tre hus ute på Tautra. Frokost inkludert.</p>
              <p className="pr">På forespørsel</p>
              <a className="l" href="https://klostergardentautra.no/nb/sov-hos-oss/" rel="noopener" target="_blank">
                Til Klostergården Tautra
              </a>
            </div>
            <div>
              <span className="t">Finn flere</span>
              <h3>Airbnb og Booking.com</h3>
              <p>Hele hus og hytter på Frosta, og hotell i Levanger og Stjørdal.</p>
              <a className="l" href="https://www.airbnb.com/frosta-municipality-norway/stays" rel="noopener" target="_blank">
                Airbnb
              </a>
              {" "}
              <a className="l" href="https://www.booking.com/searchresults.html?ss=Frosta%2C+Norway" rel="noopener" target="_blank">
                Booking.com
              </a>
            </div>
          </div>
          <p className="note">
            Priser er hentet fra stedenes egne sider i september 2026 og kan endre seg. Book direkte hos dem.
          </p>
        </div>
      </section>
    </>
  );
}
