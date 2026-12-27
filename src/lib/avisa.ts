// Saker om Myraunet Gård og RÅGO. Overskriftene er avisenes egne, oppsummeringene er våre.
// Papirutgavene av Frostingen og Innherred ligger åpent hos Nasjonalbiblioteket.

const nb = (id: string, side: number) => `https://www.nb.no/items/${id}?page=${side - 1}`;

export type Tema = "gården" | "rågo";
export type Sak = {
  dato: string;
  avis: string;
  logo?: string;
  tittel: string;
  tekst: string;
  tema: Tema[];
  url: string;
  /** Papirside hos Nasjonalbiblioteket. */
  side?: number;
  merknad?: string;
};

const frostingen = (dato: string, id: string, side: number, tittel: string, tekst: string, ...tema: Tema[]): Sak => ({
  dato, avis: "Frostingen", logo: "frostingen", tittel, tekst, tema, side, url: nb(id, side),
});

export const saker: Sak[] = [
  { dato: "2025-09-17", avis: "Adresseavisen", logo: "adressa", tittel: "Risikoen i landbruket – bør dagligvarebransjen ta sin del av ansvaret", tekst: "Gustav foreslår et felles risikofond etter at brokkoliavlinger på Frosta gikk tapt.", tema: ["rågo"], url: "https://www.adressa.no/debatt/i/93P20M/risikoen-i-landbruket-boer-dagligvarebransjen-ta-sin-del-av-ansvaret", merknad: "Debattinnlegg" },
  frostingen("2025-02-27", "16db3c76eb2b7d36e5c85fda67db08a5", 3, "– Det er gull verdt for oss", "RÅGO ga bort en varebil for én krone. Den skal fylles med medisinsk utstyr og kjøres til Ukraina.", "rågo"),
  { dato: "2024-08-31", avis: "Frostingen", logo: "frostingen", tittel: "Rågo feiret 10 år med åpen gård: - Markedet er der, og det er stor etterspørsel", tekst: "Åpen gård på Myraunet da RÅGO fylte ti år.", tema: ["gården", "rågo"], url: "https://www.frostingen.no/rago-feiret-10-ar-med-apen-gard-markedet-er-der-og-det-er-stor-ettersporsel/s/27-166-9422" },
  { dato: "2024-08-26", avis: "MN24 og Stjørdals-Nytt", logo: "sn", tittel: "Leverer over 2.000 matkasser: – Vil endre matvaner", tekst: "Høysesong for matkassene fra Frosta.", tema: ["rågo"], url: "https://www.s-n.no/naeringsliv/mn24/n/o3K52B/leverer-over-2-000-matkasser-vi-vil-endre-folks-matvaner" },
  { dato: "2024-08-05", avis: "Frostingen", logo: "frostingen", tittel: "Solgte to tonn gulrøtter på tre festivaldager: -Helt fantastisk!", tekst: "Gustav ledet Frosta-teltet på Trøndersk Matfestival, som solgte for 1,2 millioner kroner.", tema: ["rågo"], url: "https://www.frostingen.no/27-166-9914" },
  { dato: "2024-06-30", avis: "Frostingen", logo: "frostingen", tittel: "Gjensyn med gjengen: - Det var som om vi var på ungdomsskolen igjen", tekst: "2003-kullet møttes til langbord, grilling og dans på tunet.", tema: ["gården"], url: "https://www.frostingen.no/gjensyn-med-gjengen-det-var-som-om-vi-var-pa-ungdomsskolen-igjen/s/27-166-9401" },
  { dato: "2024-03-04", avis: "SpareBank 1 SMN", logo: "sparebank1", tittel: "Tilleggsnæring på gården: RÅGO leverer lokal matglede i kortreist kasse", tekst: "Banken forteller om RÅGO som tilleggsnæring på gården.", tema: ["rågo"], url: "https://www.sparebank1.no/nb/smn/om-oss/nyheter/lokal-matglede-i-kortreist-kasse.html", merknad: "Bankens nettside" },
  { dato: "2023-08-08", avis: "Frostingen", logo: "frostingen", tittel: "Elleville tilstander - satte rekord på rekord i Trondheim", tekst: "RÅGO fikk over 400 nye kunder på tre festivaldager.", tema: ["rågo"], url: "https://www.frostingen.no/elleville-tilstander-satte-rekord-pa-rekord-i-trondheim/s/27-166-7675" },
  frostingen("2023-08-03", "348a7a7a7f792de9e3c64267f71309dd", 2, "Klare for å innta Trondheim med matskatter og Frosta-sjarm", "Gustav og de andre frostingene laster bilen før matfestivalen.", "rågo"),
  { dato: "2023-01-30", avis: "MN24", logo: "mn24", tittel: "Færre unner seg lokale delikatesser: - Noen begrunner det med dårligere råd", tekst: "Folkene i RÅGO merker at maten er blitt dyrere for kundene.", tema: ["rågo"], url: "https://www.mn24.no/adresseavisen/n/O8j8gq/matselgerne-merker-at-folk-har-det-vanskeligere" },
  frostingen("2022-08-18", "e787d77325842d53b60a9ddccd995008", 12, "- Kvamdalen er Frostas Toscana", "Hanne og Gustav tok med gjester på grønnsaksafari mellom artisjokker og bondebønner.", "gården", "rågo"),
  frostingen("2022-08-11", "7d829bf54d8b3d35f1c5135692be3a30", 18, "Skal dele ut 5000 grønnsaksposer på to dager", "Grønnsaker fra Frosta til publikum under sykkelrittet Arctic Race of Norway.", "rågo"),
  frostingen("2022-08-04", "ff649bec4d3cf22cb6075ff258eac321", 2, "Bærekraftprisen gikk til Frosta", "RÅGO vant bærekraftprisen på Trøndersk Matfestival.", "rågo"),
  frostingen("2022-07-28", "dd78db82b82115d6db67a8443762fbef", 2, "Rågo konkurrerer om gjev pris", "RÅGO var en av tre finalister til bærekraftprisen.", "rågo"),
  frostingen("2022-05-12", "9e322b59795c7a83a528d277a3983077", 14, "Vårslæpp ble vinterslæpp", "Loppemarked i fjøset på Myraunet, etter rydding i ting fra flere generasjoner.", "gården"),
  { dato: "2022-02-10", avis: "Frostingen", logo: "frostingen", tittel: "Rågo har rusta seg for å vokse videre", tekst: "Gasellebedrift for tredje år på rad.", tema: ["rågo"], url: "https://www.frostingen.no/rago-har-rusta-seg-for-a-vokse-videre/s/27-166-6999" },
  { dato: "2021-10-14", avis: "Frostingen", logo: "frostingen", tittel: "Henter inspirasjon hos naboen", tekst: "Gustav fortalte om RÅGO da folk fra mat og reiseliv var på studietur til Frosta.", tema: ["rågo"], url: "https://www.frostingen.no/henter-inspirasjon-hos-naboen/s/27-166-5919" },
  { dato: "2020-08-24", avis: "Stjørdal Rotaryklubb", logo: "rotary", tittel: "Bedriftsbesøk hos Rågo og Myraunet Gård på Frosta", tekst: "Rotaryklubben på besøk hos Hanne og Gustav.", tema: ["gården", "rågo"], url: "https://stjordal.rotary.no/no/nyhetsdetaljer/87", merknad: "Klubbens nettside" },
  frostingen("2020-08-06", "085bb4ba433ad2fb73527d0ce224db8f", 14, "Matfestival litt her og litt der", "Ordførerne i Frosta og Trondheim åpnet RÅGOs bod på Torvet.", "rågo"),
  frostingen("2020-07-09", "4f87b009735ab54155bc45258005a4c6", 9, "Frostagrønnsaker på Torvet hele tiden", "RÅGO fikk ja til å bygge et utsalg på Torvet i Trondheim.", "rågo"),
  { dato: "2020-07-07", avis: "NT24", logo: "nt24", tittel: "Rågo-eventyret: Nærmer seg 10 millioner kroner i omsetning", tekst: "Om veksten i RÅGO.", tema: ["rågo"], url: "https://www.nt24.no/rago-eventyret-narmer-seg-10-millioner-kroner-i-omsetning/s/5-120-1314", merknad: "Krever abonnement" },
  { dato: "2020-06-02", avis: "Adresseavisen", logo: "adressa", tittel: "Frosta-gründer vil gi Trondheim noe byen mangler", tekst: "Gustav vil åpne en paviljong for lokalmat på Torvet.", tema: ["rågo"], url: "https://www.adressa.no/kultur/i/a7PM37/frosta-grunder-vil-gi-trondheim-noe-byen-mangler" },
  frostingen("2020-03-05", "0d12b2e1986a3118675c594db235fb85", 10, "Gjør kålen kul igjen", "Hanne om å spise etter sesong, og om oppskriftene som følger med kassene.", "rågo"),
  frostingen("2019-11-07", "8d036997009a53cf1ef993f520273192", 6, "Trondheims Kjøkkenhage AS i det gode selskap", "Selskapet bak RÅGO kom med på lista over årets gaseller.", "rågo"),
  { dato: "2019-07-18", avis: "Stjørdals-Nytt", logo: "sn", tittel: "Får grønnsakene levert på døra", tekst: "RÅGO hadde rundt 1 500 kunder og 11 ansatte.", tema: ["rågo"], url: "https://www.s-n.no/nyheter/n/zEOm45/faar-groennsakene-levert-paa-doera" },
  frostingen("2018-11-15", "ed8df1f440593833b640f2f18c7f0e74", 2, "BU-prisen til «RÅGO matkasser»", "Hanne og Gustav fikk prisen hjemme på gården, og insisterte på å servere lunsjen selv.", "gården", "rågo"),
  { dato: "2018-11-08", avis: "Nea Radio", logo: "nearadio", tittel: "RÅGO pris", tekst: "Om Bygdeutviklingsprisen for Trøndelag.", tema: ["rågo"], url: "https://www.nearadio.no/nyheter/n/BWwel7/raago-pris" },
  { dato: "2018-11-08", avis: "Innovasjon Norge", logo: "ntb", tittel: "«RÅGO matkasser» mottar Bygdeutviklingsprisen for Trøndelag", tekst: "Kunngjøringen av prisen.", tema: ["rågo"], url: "https://kommunikasjon.ntb.no/pressemelding/17856263/rago-matkasser-mottar-bygdeutviklingsprisen-for-trondelag?publisherId=89989", merknad: "Pressemelding" },
  { dato: "2018-09-21", avis: "NRK Trøndelag", logo: "nrk", tittel: "Norske bønder prøver å knekke søtpotet-koden", tekst: "Gustav lyktes med søtpotet på første forsøk.", tema: ["gården", "rågo"], url: "https://www.nrk.no/trondelag/gustav-myraune-fra-myraunet-gard-pa-frosta-lyktes-med-sotpotet-pa-forste-forsok-1.14210847" },
  frostingen("2017-10-26", "726276894a12c7f3078df378ebefa8c2", 20, "Felles interesser", "Finske og svenske bønder på tur i Trøndelag hadde Myraunet som første stopp på Frosta.", "gården", "rågo"),
  frostingen("2017-08-10", "470b2be4ae3351bb060ee82aaaf59dcb", 10, "Enda større enn i fjor", "RÅGO på Trøndersk Matfestival, nå med 550 kunder.", "rågo"),
  { dato: "2017-01-08", avis: "Adresseavisen", logo: "adressa", tittel: "Tjener penger på lokal grønnsakskasse", tekst: "RÅGO hadde nådd 600 kunder.", tema: ["rågo"], url: "https://www.adressa.no/okonomi/i/L177wJ/leverer-gronnsaker-pa-dora-til-kunder-i-trondheim" },
  { dato: "2016-10-19", avis: "Motor", logo: "motor", tittel: "Frosta og Stiklestad viser vår historiske forankring", tekst: "NAFs medlemsblad tar med Myraunet i en reiserute, med historien fra 1557.", tema: ["gården"], url: "https://www.motor.no/frosta-og-stiklestad-viser-var-historiske-forankring/122844" },
  frostingen("2016-09-15", "b9c1348d1f56833b7d9270eb4b68ac1a", 7, "Imponert over stå-på-viljen", "Stortingspolitikere på besøk hos bønder og grønnsaksprodusenter på Frosta.", "rågo"),
  { dato: "2016-09-15", avis: "Innherred", logo: "innherred", tittel: "Lokale bønder kaster seg på matkassene", tekst: "RÅGO på sin første tur til Levanger.", tema: ["rågo"], side: 26, url: nb("5777d09607c8b6f49875badbfc669b5e", 26) },
  frostingen("2016-09-08", "84afa478c3cf67ec326c142be9a3732a", 13, "En godt gjemt godbit", "Et matmarked i Paris ga Hanne og Gustav ideen til å dyrke artisjokk på gården.", "gården"),
  { dato: "2016-08-15", avis: "Dagens Perspektiv", logo: "dagensperspektiv", tittel: "Lokal innovasjon: Rågo på lokal mat", tekst: "RÅGO var nominert til Årets lokalmatgründer.", tema: ["rågo"], url: "https://www.dagensperspektiv.no/nyheter/lokal-innovasjon-rago-pa-lokal-mat/501422" },
  frostingen("2016-06-23", "40b2060562fc2126fc8cf4dee0550747", 23, "RÅGO kan bli årets spire", "En av ti nominerte til Årets Landlige Spire.", "rågo"),
  { dato: "2016-04-22", avis: "Nationen", logo: "nationen", tittel: "Leverer grønt i kassevis til folket", tekst: "På rundtur med varebilen. RÅGO har 400 kunder, og pågangen er større enn kapasiteten.", tema: ["gården", "rågo"], url: "https://www.nationen.no/leverer-gront-i-kassevis-til-folket/s/23-148-137584" },
  { dato: "2015-11-16", avis: "Stjørdals-Nytt", logo: "sn", tittel: "Leverer maten på døra", tekst: "RÅGO henter grønnsaker fra 15 til 20 produsenter på Frosta.", tema: ["rågo"], url: "https://www.s-n.no/nyheter/n/XbMGvm/leverer-maten-paa-doera" },
  frostingen("2015-10-01", "c07fa15c33e340a07cae3b15b7519af8", 6, "Når mat blir filosofi", "Vegetarkokker lagde mat på tunet for dem som dyrker råvarene.", "gården", "rågo"),
  { dato: "2015-09-10", avis: "Bondebladet", logo: "bondebladet", tittel: "Gustav kastet seg på matkasse-trenden", tekst: "Hvordan Gustav begynte å levere Frosta-grønnsaker på døra i Trondheim.", tema: ["rågo"], url: "https://www.bondebladet.no/gustav-kastet-seg-pa-matkasse-trenden/s/23-150-120332" },
  { dato: "2015-04-06", avis: "Adresseavisen", logo: "adressa", tittel: "Får grønt fra Frosta rett hjem på døra", tekst: "Hjemme hos en familie på Lade som får kasse annenhver uke.", tema: ["rågo"], url: "https://www.adressa.no/okonomi/i/jzeaMw/far-gront-fra-frosta-rett-hjem-pa-dora" },
  frostingen("2014-09-11", "0ecebdbab46882a27ac0e66a5611940b", 10, "Drømmen som ble til virkelighet", "Gustav snekrer de første kassene selv, med logoen brent inn for hånd.", "rågo"),
  frostingen("2014-07-03", "41b2a60cec6a99e37959e98e1fd61f5f", 2, "RÅGO fra Trondheims kjøkkenhage", "RÅGO blir presentert i bygdeavisa, like før oppstarten.", "rågo"),
  frostingen("2012-11-08", "95ea2593f34b59bb193c85158a5837cc", 17, "Da er julesmakinga overstått", "Frosta Akevittforening hadde julesmaking i fjøset på Myraunet.", "gården"),
  frostingen("2012-07-05", "bfeb0e7b01be5ac5f505ae00989e674c", 9, "Marvin med dame", "Nord-Trøndelag Høyre hadde sommermøte på Myraunet.", "gården"),
  frostingen("2011-10-27", "834c4e9c8a2be5c522045441a7d676f4", 8, "Med fokus på verdiskaping", "Studentene i Start NTNU hadde helgesamling på gården.", "gården"),
  frostingen("2011-04-14", "93e52a66901e11bc3234f3369776c4f0", 20, "Norgespremiere på Frosta!", "Akevitten Tautra ble servert for første gang, for over 60 gjester i Gildesalen.", "gården"),
  frostingen("2011-03-24", "03c6606501edeb39ccfdbf08a9868897", 5, "Akevittvenner på Frosta", "Om akevittkvelden på Myraunet.", "gården"),
  frostingen("2011-03-10", "4d77d1a615ec06044a2cfd894d9ede89", 7, "Norske Akevitters Venner...på Frosta?", "Kjersti inviterer til akevittkveld på gården.", "gården"),
  frostingen("2007-09-13", "915f580ad028c0c9c3100e0ef75c25f3", 13, "Møte med deltidsfrostinger", "Kommunen inviterte hytteeierne til kaffe og samtale på Myraunet.", "gården"),
  frostingen("2007-03-22", "5e28d315fd75718ef318c6e180582eec", 11, "Siste Rapprennet", "Sesongens siste skirenn ble flyttet til Myraunet fordi det manglet snø. 84 stilte til start.", "gården"),
  { dato: "1933-12-22", avis: "Frostingen", logo: "frostingen", tittel: "Om Gunnar Myraunet", tekst: "Bygdeavisa minnes Gunnar, som kjøpte gården i 1874 og ble 92 år.", tema: ["gården"], url: "https://www.nb.no/items/78230c756fd592e28e3ad18408f52937" },
];
