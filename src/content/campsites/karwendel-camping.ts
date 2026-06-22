import type { CampsiteConfig } from "../types";

/**
 * Karwendel Camping — Maurach am Achensee, Tirol.
 * Inhalte 100 % aus raw/digest dieses Leads. Du-Anrede. Original-Palette (kein theme), heroVariant "center".
 */
const IMG = "/campsites/karwendel-camping";

const karwendelCamping: CampsiteConfig = {
  name: "Karwendel Camping",
  shortName: "Karwendel",
  slug: "karwendel-camping",
  ort: "Maurach am Achensee",
  region: "Tirol",
  brandKind: "Camping am Achensee",
  regionLong: "Ferienregion Achensee · Tirol · Österreich",

  heroVariant: "center",

  claim: "Ruhig am Waldrand, umrahmt vom Karwendel",
  claimEmphasis: "umrahmt vom Karwendel",
  emailDetail: "euer neues Freizeit- und Badehaus auf 4-Sterne-Niveau",
  intro:
    "Ein gemütlicher, familienfreundlicher Platz am Waldrand in Maurach am Achensee — sehr ruhig gelegen, parzellierte Stellplätze mit Strom und Kabel-TV, und der Seespitz-Badestrand nur acht Gehminuten entfernt.",

  statement: {
    text: "Bei uns wachst du auf, wo die Karwendelwände den Morgen rahmen und der Wald gleich hinterm Vorzelt beginnt.",
    emphasis: "der Wald gleich hinterm Vorzelt",
  },

  pillars: [
    {
      title: "Am Fuße des Bärenkopf",
      text: "Der Platz liegt direkt am Einstieg zum Bärenkopf-Klettergarten — Berge beginnen hier vor dem Vorzelt.",
      image: { src: `${IMG}/baerenkopf.webp`, alt: "Karwendel Camping am Fuße des Bärenkopf-Massivs" },
    },
    {
      title: "Nah am Achensee",
      text: "Zum neuen Seespitz-Badestrand sind es nur acht Gehminuten — Tirols größter See ist gleich nebenan.",
      image: { src: `${IMG}/lage-achensee.webp`, alt: "Luftbild des Karwendel Camping mit Blick zum Achensee" },
    },
    {
      title: "Eigenes Restaurant",
      text: "Gutbürgerliche Küche und Wildspezialitäten aus eigener Jagd — auch Einheimische kehren gern ein.",
      image: { src: `${IMG}/restaurant.webp`, alt: "Restaurant des Karwendel Camping in Maurach am Achensee" },
    },
  ],

  usps: [
    "90 parzellierte Stellplätze",
    "Freizeit- & Badehaus",
    "Eigenes Restaurant",
    "Indoor-Spielraum",
    "WLAN am ganzen Platz",
    "Loipe direkt am Platz",
  ],

  trust: {
    heading: "Darauf ist beim Karwendel Camping Verlass",
    headingEmphasis: "Verlass",
    intro:
      "Seit Jahren in Familienhand: ein neues Freizeit- und Badehaus auf 4-Sterne-Niveau, ein eigenes Restaurant mit Wildspezialitäten und eine Lage, die ruhiger kaum sein könnte.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/hero-luftbild.webp`, alt: "Luftbild: Karwendel Camping am Waldrand mit Blick auf den Achensee" },
  },

  breather: {
    image: { src: `${IMG}/achensee-fjord.webp`, alt: "Blick über den Achensee, den „Fjord Tirols“" },
    line: "Der Achensee — der „Fjord Tirols“.",
  },

  camping: {
    heading: "Dein Platz in Maurach",
    intro:
      "Vom parzellierten Stellplatz bis zum Freizeit- und Badehaus — bei uns ist alles da, was einen entspannten Campingtag ausmacht.",
    features: [
      {
        title: "Parzellierte Stellplätze",
        text: "90 Stellplätze von 80 bis 100 m², alle mit Strom- und Kabel-TV-Anschluss — eben und gepflegt am Waldrand.",
        image: { src: `${IMG}/stellplaetze.webp`, alt: "Parzellierte Stellplätze am Karwendel Camping" },
      },
      {
        title: "Komfort-Miet-Badezimmer",
        text: "Eigene Miet-Badezimmer mit Dusche, WC und Doppelwaschbecken — Privatsphäre wie zu Hause am Stellplatz.",
        image: { src: `${IMG}/mietbad.webp`, alt: "Miet-Badezimmer im Freizeit- und Badehaus" },
      },
      {
        title: "Fitnessraum",
        text: "Im neuen Freizeit- und Badehaus trainierst du mit Bergblick — auch Infrarotkabine und Skiraum gehören dazu.",
        image: { src: `${IMG}/fitnessraum.webp`, alt: "Fitnessraum im Freizeit- und Badehaus des Karwendel Camping" },
      },
      {
        title: "Sonnenterrasse am Platz",
        text: "Gemütliche Lounge-Terrasse direkt am Restaurant — der ideale Platz für den Ausklang nach dem Urlaubstag.",
        image: { src: `${IMG}/terrasse.webp`, alt: "Lounge-Terrasse am Restaurant des Karwendel Camping" },
      },
      {
        title: "Wintercamping & Loipe",
        text: "Auch im Winter geöffnet: Die Langlaufloipe startet direkt am Platz, der Skiraum ist gleich nebenan.",
        image: { src: `${IMG}/wintercamping.webp`, alt: "Langlaufloipe am Achensee direkt beim Karwendel Camping" },
      },
      {
        title: "Kleine Blockhütten",
        text: "Gemütliche kleine Blockhütten mit 10 und 15 m² für eine unkomplizierte Übernachtung — Preise auf Anfrage.",
        image: { src: `${IMG}/blockhuette.webp`, alt: "Kleine Blockhütte am Karwendel Camping" },
      },
    ],
  },

  mobilheime: {
    heading: "Lieber feste Wände?",
    intro:
      "Neben dem Stellplatz vermieten wir komfortable Ferienwohnungen und Blockhäuser — ideal, wenn du es etwas gemütlicher magst.",
    items: [
      {
        name: "Ferienwohnung Bergblick",
        kind: "2–6 Personen · ca. 85 m²",
        text: "Großzügige Wohnung mit eigener Küche und Bergblick — Platz für bis zu sechs Personen.",
        image: { src: `${IMG}/fewo-bergblick.webp`, alt: "Wohnbereich der Ferienwohnung Bergblick" },
        priceFrom: 125,
        features: ["Eigene Küche", "ca. 85 m²", "bis 6 Personen"],
      },
      {
        name: "Ferienwohnung Weissenbach",
        kind: "1–2 Personen · ca. 26–30 m²",
        text: "Gemütliche kleine Ferienwohnung mit eigenem Privatsanitär — ideal für Paare und Alleinreisende.",
        image: { src: `${IMG}/fewo-weissenbach.webp`, alt: "Ferienwohnung Weissenbach mit Küchenzeile und Schlafbereich" },
        priceFrom: 87,
        features: ["Privatsanitär", "ca. 26–30 m²", "für 1–2 Personen"],
      },
      {
        name: "Blockhäuser am Platz",
        kind: "Achenseer Hüttendörfl",
        text: "Urige Holzblockhäuser in traditioneller Tiroler Bauweise — Urlaub mit echtem Hüttencharme.",
        image: { src: `${IMG}/blockhaus.webp`, alt: "Wohnzimmer eines Holzblockhauses am Karwendel Camping" },
        features: ["Tiroler Bauweise", "Holzblockhaus", "Preise auf Anfrage"],
      },
    ],
  },

  kinder: {
    heading: "Kinderparadies bei jedem Wetter",
    intro:
      "Großer Kinderspielplatz draußen und ein Indoor-Spielraum drinnen — hier wird Kindern garantiert nicht langweilig.",
    features: [
      {
        title: "Indoor-Spielraum",
        text: "Klettern, rutschen und toben im großen Indoor-Spielraum — perfekt, wenn das Wetter draußen mal nicht mitspielt.",
        image: { src: `${IMG}/indoor-spielraum.webp`, alt: "Indoor-Spielraum am Karwendel Camping" },
      },
      {
        title: "Spiel & Spaß drinnen",
        text: "Softplay-Anlage, Bällebad und Klettergerüst sorgen für grenzenlosen Spielspaß mitten am Platz.",
        image: { src: `${IMG}/spielspass.webp`, alt: "Kletter- und Softplay-Anlage im Indoor-Spielraum" },
      },
    ],
  },

  aktivitaeten: {
    heading: "Rund um den Achensee",
    intro:
      "Ob Sommer oder Winter — am Achensee gibt es fast keine Grenzen: Wandern, Baden, Klettern, Langlaufen und vieles mehr.",
    items: [
      {
        title: "Klettern am See",
        text: "Kletter- und Klettersteig-Abenteuer über dem türkisen Achensee — der Einstieg liegt direkt am Platz.",
        image: { src: `${IMG}/klettern.webp`, alt: "Klettern über dem Achensee bei Maurach" },
      },
      {
        title: "Baden & Bootfahren",
        text: "Schwimmen, Tretboot und Segeln auf Tirols größtem See — das klare Wasser lädt den ganzen Sommer ein.",
        image: { src: `${IMG}/baden-boot.webp`, alt: "Familie beim Tretbootfahren auf dem Achensee" },
      },
      {
        title: "Wandern",
        text: "Unzählige Wege führen vom Platz in den Naturpark Karwendel und rund um den Achensee.",
        image: { src: `${IMG}/wandern.webp`, alt: "Wanderweg über dem Achensee" },
      },
      {
        title: "Naturpark Karwendel",
        text: "Österreichs größter Naturpark vor der Tür — Almwiesen, Gipfel und seltene Tierwelt warten.",
        image: { src: `${IMG}/naturpark.webp`, alt: "Almwiesen und Gipfel im Naturpark Karwendel" },
      },
      {
        title: "Winterzauber",
        text: "Pferdeschlittenfahrten, Rodeln und Schneeschuhwandern machen den Winter am Achensee zum Erlebnis.",
        image: { src: `${IMG}/winterzauber.webp`, alt: "Pferdeschlittenfahrt im Winter am Achensee" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg an den Achensee",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die Inntalautobahn A12 bis Wiesing, dann die Achenseestraße B181 hinauf nach Maurach — gut beschildert.",
      },
      {
        title: "Mit der Bahn",
        text: "Bahnhof Jenbach, von dort mit der nostalgischen Achenseebahn oder dem Regiobus nach Maurach am Achensee.",
      },
      {
        title: "Vor Ort",
        text: "Mit der AchenseeCard fährst du kostenlos mit dem Regiobus durch die ganze Ferienregion Achensee.",
      },
    ],
  },

  galerie: {
    heading: "Eindrücke vom Platz",
    headingEmphasis: "Eindrücke",
    intro:
      "Vom Sonnenuntergang über den Bergen bis zur gemütlichen Stube — ein paar Eindrücke aus Maurach am Achensee.",
    tag: "Sommer & Winter",
    moreCount: 40,
    images: [
      { src: `${IMG}/galerie-terrasse.webp`, alt: "Das Achenseer Hüttendörfl am Karwendel Camping" },
      { src: `${IMG}/galerie-fewo-abend.webp`, alt: "Ferienwohnungen am Abend vor der Bergkulisse" },
      { src: `${IMG}/galerie-schlafzimmer.webp`, alt: "Schlafzimmer im Holzblockhaus am Karwendel Camping" },
      { src: `${IMG}/galerie-badezimmer.webp`, alt: "Gemütliche Küche im Holzblockhaus am Karwendel Camping" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz in Maurach",
    headingEmphasis: "deinen Platz",
    intro:
      "Wähle Zeitraum und Unterkunft — Familie Kinigadner meldet sich persönlich mit deiner Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote:
      "Richtpreise pro Nacht — Camping: Stellplatz + 2 Erwachsene, Nebensaison, zzgl. Kurtaxe € 3 p. P., Umweltbeitrag € 3 und Strom. Ferienwohnungen ab Nebensaison, zzgl. Endreinigung. Stand 10/2025 — bitte bestätigen.",
    highlight: {
      title: "Ganzjährig geöffnet",
      text: "Sommercamping, Wintercamping und Saisonplätze — bei uns campst du das ganze Jahr.",
    },
    categories: [
      { id: "stellplatz", label: "Stellplatz (Wohnmobil/Wohnwagen)", perNight: 33, perExtraGuest: 11 },
      { id: "zelt", label: "Zeltplatz", perNight: 31, perExtraGuest: 11 },
      { id: "fewo-weissenbach", label: "Ferienwohnung Weissenbach", perNight: 87 },
      { id: "fewo-bergblick", label: "Ferienwohnung Bergblick", perNight: 125, perExtraGuest: 15 },
    ],
  },

  kontakt: {
    tel: "+43 5243 6116",
    telHref: "tel:+4352436116",
    mail: "info@karwendel-camping.at",
    adresse: "Planbergstraße 23 · 6212 Maurach am Achensee · Tirol",
    coords: { lat: 47.4216787, lng: 11.7406551 },
  },

  languages: ["DE", "EN"],

  nav: [
    {
      label: "Camping",
      href: "#camping",
      children: [
        { label: "Stellplätze", href: "#camping" },
        { label: "Preise", href: "#booking" },
      ],
    },
    { label: "Unterkünfte", href: "#mobilheime" },
    { label: "Familie", href: "#kinder" },
    { label: "Achensee", href: "#aktivitaeten" },
    {
      label: "Kontakt",
      href: "#booking",
      children: [
        { label: "Anreise", href: "#anreise" },
        { label: "Kontakt", href: "#kontakt" },
      ],
    },
  ],
};

export default karwendelCamping;
