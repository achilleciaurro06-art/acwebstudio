import type { L } from "@/lib/i18n";

export type Media =
  | { kind: "image"; src: string; alt: L }
  | { kind: "video"; src: string; poster: string; alt: L }
  | { kind: "placeholder"; label: string; alt: L };

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: L;
  summary: L;
  year: string;
  /** Visual theme for the case study page. */
  theme: { name: "stone" | "ice" | "studio" | "volt"; accent: string; palette: { name: string; hex: string }[] };
  cover: Media;
  /** Short loop shown in the selected-work list. */
  preview: Media;
  disciplines: L;
  status: L;
  intro: L;
  concept: L;
  objectives: L[];
  direction: L;
  gallery: { src: string; alt: L; wide?: boolean }[];
  development: L;
  motion?: { media: Media; text: L; details: { k: L; v: L }[] };
  website: L;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "architecture",
    index: "01",
    title: "Architecture",
    category: { it: "Architettura · Web + 3D", en: "Architecture · Web + 3D" },
    summary: {
      it: "Un'esperienza architettonica contemporanea: una villa in cemento e vetro con piscina e un'animazione cinematografica della costruzione.",
      en: "A contemporary architectural experience featuring a concrete and glass villa, swimming pool and cinematic construction animation.",
    },
    year: "2026",
    theme: {
      name: "stone",
      accent: "#D8C6A5",
      palette: [
        { name: "Concrete", hex: "#C9C4BB" },
        { name: "Travertine", hex: "#D8C6A5" },
        { name: "Larch", hex: "#8A5A3B" },
        { name: "Dusk", hex: "#1B2230" },
      ],
    },
    cover: {
      kind: "image",
      src: "/media/architecture/cover.webp",
      alt: {
        it: "Villa contemporanea in pietra, intonaco e legno su un pendio sopra il lago, al tramonto",
        en: "Contemporary villa in stone, render and timber on a hillside above the lake at sunset",
      },
    },
    preview: {
      kind: "video",
      src: "/media/architecture/timelapse-card.mp4",
      poster: "/media/architecture/timelapse-card-poster.webp",
      alt: { it: "Timelapse della costruzione della villa", en: "Timelapse of the villa being built" },
    },
    disciplines: { it: "Direzione artistica, sequenza video, web design", en: "Art direction, video sequence, web design" },
    status: { it: "Concept · sito in sviluppo", en: "Concept · website in development" },
    intro: {
      it: "Un concept per studi di architettura e imprese edili di fascia alta: raccontare un edificio non solo da finito, ma mentre prende forma, fase dopo fase.",
      en: "A concept for high-end architecture practices and builders: presenting a building not only finished, but while it takes shape, phase by phase.",
    },
    concept: {
      it: "Le foto di un'opera finita mostrano il risultato, non il lavoro. L'idea è usare la costruzione come racconto: dallo scavo alla villa illuminata al tramonto, la stessa inquadratura evolve e il visitatore capisce competenza, tempi e cura del cantiere.",
      en: "Photos of a finished building show the result, not the work. The idea is to use construction as the story: from excavation to the villa lit at dusk, the same frame evolves, and visitors understand the expertise, timing and care behind the site.",
    },
    objectives: [
      { it: "Rendere visibile il processo costruttivo, non solo il risultato.", en: "Make the building process visible, not only the result." },
      { it: "Dare a un'impresa locale una presenza da studio internazionale.", en: "Give a local builder the presence of an international practice." },
      { it: "Guidare il visitatore verso una richiesta di sopralluogo.", en: "Lead visitors towards requesting a site visit." },
    ],
    direction: {
      it: "Luce calda di fine giornata, materiali veri (pietra, travertino, larice) e un paesaggio lacustre del Nord Italia. Tipografia sobria, molto spazio vuoto e nessun effetto superfluo: deve sembrare un libro di architettura.",
      en: "Warm late-day light, real materials (stone, travertine, larch) and a Northern Italian lake landscape. Restrained typography, generous negative space and no superfluous effects: it should feel like an architecture book.",
    },
    gallery: [
      { src: "/media/architecture/phase-1.webp", alt: { it: "Fase 1: scavo e fondazioni", en: "Phase 1: excavation and foundations" } },
      { src: "/media/architecture/phase-2.webp", alt: { it: "Fase 2: struttura in cemento armato", en: "Phase 2: reinforced concrete frame" } },
      { src: "/media/architecture/phase-3.webp", alt: { it: "Fase 3: involucro e coperture", en: "Phase 3: envelope and roofs" } },
      { src: "/media/architecture/phase-4.webp", alt: { it: "Fase 4: rivestimenti e serramenti", en: "Phase 4: cladding and glazing" } },
      { src: "/media/architecture/phase-5.webp", alt: { it: "Fase 5: esterni e paesaggio", en: "Phase 5: exterior and landscape" }, wide: true },
    ],
    development: {
      it: "Cinque fasi costruttive con la stessa inquadratura aerea: sul sito diventano un racconto a scorrimento, in cui ogni fase si sostituisce alla precedente.",
      en: "Five construction phases from the same aerial viewpoint: on the website they become a scroll-driven story where each phase replaces the one before.",
    },
    motion: {
      media: {
        kind: "video",
        src: "/media/architecture/timelapse.mp4",
        poster: "/media/architecture/timelapse-poster.webp",
        alt: { it: "Timelapse cinematografico della costruzione della villa", en: "Cinematic timelapse of the villa construction" },
      },
      text: {
        it: "La sequenza di costruzione è pensata per l'apertura del sito: breve, senza audio, in loop, leggera da caricare.",
        en: "The construction sequence is designed to open the website: short, silent, looping and light to load.",
      },
      details: [
        { k: { it: "Formato", en: "Format" }, v: { it: "Video H.264, 720p, loop", en: "H.264 video, 720p, loop" } },
        { k: { it: "Uso", en: "Use" }, v: { it: "Hero e sezione processo", en: "Hero and process section" } },
      ],
    },
    website: {
      it: "Il sito di questo concept è in sviluppo. I contenuti visivi qui sopra sono definitivi; la demo navigabile verrà pubblicata appena completata.",
      en: "The website for this concept is in development. The visuals above are final; the browsable demo will be published once complete.",
    },
  },
  {
    slug: "next-generation",
    index: "02",
    title: "Next Generation",
    category: { it: "Prodotto · Blender + sito immersivo", en: "Product · Blender + immersive site" },
    summary: {
      it: "Un concept di prodotto premium: una bottiglia moderna, animazione in Blender e un sito di prodotto immersivo.",
      en: "A premium product concept featuring a modern bottle, Blender animation and an immersive product website.",
    },
    year: "2026",
    theme: {
      name: "ice",
      accent: "#B9D9FF",
      palette: [
        { name: "Graphite", hex: "#0B0F17" },
        { name: "Midnight", hex: "#111C30" },
        { name: "Signal", hex: "#397BFF" },
        { name: "Ice", hex: "#B9D9FF" },
      ],
    },
    cover: {
      kind: "image",
      src: "/media/next-generation/cover.webp",
      alt: {
        it: "Bottiglia nera con anello luminoso blu e display della temperatura su una base riflettente",
        en: "Black bottle with a glowing blue ring and temperature display on a reflective base",
      },
    },
    preview: {
      kind: "video",
      src: "/media/next-generation/film.mp4",
      poster: "/media/next-generation/film-poster.webp",
      alt: { it: "Film di prodotto della bottiglia NOVA", en: "Product film of the NOVA bottle" },
    },
    disciplines: { it: "Modellazione 3D, animazione, sviluppo web", en: "3D modelling, animation, web development" },
    status: { it: "Concept · demo online", en: "Concept · demo online" },
    intro: {
      it: "NOVA è una bottiglia smart immaginata dallo studio: un oggetto tecnico che deve sembrare desiderabile prima ancora di essere spiegato.",
      en: "NOVA is a smart bottle imagined by the studio: a technical object that has to feel desirable before it is even explained.",
    },
    concept: {
      it: "Presentare un prodotto che non esiste ancora come se fosse già sullo scaffale di un negozio premium. Il modello 3D sostituisce il servizio fotografico: ogni inquadratura, materiale e luce è sotto controllo.",
      en: "Present a product that doesn't exist yet as if it were already on the shelf of a premium store. The 3D model replaces the photo shoot: every angle, material and light is under control.",
    },
    objectives: [
      { it: "Costruire un'identità di prodotto credibile solo con il 3D.", en: "Build a credible product identity using 3D alone." },
      { it: "Spiegare i dettagli tecnici con viste esplose e primi piani.", en: "Explain technical details with exploded views and close-ups." },
      { it: "Creare un sito che si comporti come una presentazione di lancio.", en: "Create a website that behaves like a launch presentation." },
    ],
    direction: {
      it: "Studio buio, un'unica luce blu che disegna i profili, superfici satinate e riflessi controllati. Il display della temperatura e l'anello luminoso sono gli unici punti di colore.",
      en: "A dark studio, a single blue light drawing the silhouettes, satin surfaces and controlled reflections. The temperature display and the glowing ring are the only points of colour.",
    },
    gallery: [
      { src: "/media/next-generation/exploded.webp", alt: { it: "Vista esplosa dei componenti della bottiglia", en: "Exploded view of the bottle components" }, wide: true },
      { src: "/media/next-generation/cap.webp", alt: { it: "Primo piano del tappo", en: "Close-up of the cap" } },
      { src: "/media/next-generation/display.webp", alt: { it: "Display della temperatura", en: "Temperature display" } },
      { src: "/media/next-generation/ring.webp", alt: { it: "Anello luminoso", en: "Light ring" } },
      { src: "/media/next-generation/profile.webp", alt: { it: "Profilo laterale", en: "Side profile" } },
      { src: "/media/next-generation/base.webp", alt: { it: "Base del prodotto", en: "Product base" } },
      { src: "/media/next-generation/atmos.webp", alt: { it: "Inquadratura d'atmosfera", en: "Atmospheric shot" }, wide: true },
    ],
    development: {
      it: "Ogni still è renderizzato dallo stesso file Blender: viste esplose, dettagli e inquadrature d'atmosfera condividono materiali e luci, così il prodotto resta coerente in ogni pagina.",
      en: "Every still is rendered from the same Blender file: exploded views, details and atmospheric shots share materials and lights, so the product stays consistent on every page.",
    },
    motion: {
      media: {
        kind: "video",
        src: "/media/next-generation/film.mp4",
        poster: "/media/next-generation/film-poster.webp",
        alt: { it: "Film di prodotto NOVA renderizzato in Blender", en: "NOVA product film rendered in Blender" },
      },
      text: {
        it: "Il film di prodotto è renderizzato in Blender e consegnato come video ottimizzato: qualità cinematografica senza il costo di un rendering in tempo reale.",
        en: "The product film is rendered in Blender and delivered as an optimised video: cinematic quality without the cost of real-time rendering.",
      },
      details: [
        { k: { it: "Strumento", en: "Tool" }, v: { it: "Blender", en: "Blender" } },
        { k: { it: "Consegna", en: "Delivery" }, v: { it: "Video H.264 web, poster WebP", en: "Web H.264 video, WebP poster" } },
      ],
    },
    website: {
      it: "Il sito di prodotto usa il film come apertura e i render come capitoli a scorrimento. È una demo concept consultabile online.",
      en: "The product site uses the film as its opening and the renders as scroll-driven chapters. It is a concept demo you can browse online.",
    },
    demo: "https://nova-water-five.vercel.app",
  },
  {
    slug: "industrial",
    index: "03",
    title: "Industrial",
    category: { it: "Edilizia e macchine · Blender", en: "Construction & machinery · Blender" },
    summary: {
      it: "Un concept per edilizia e macchine pesanti: un camion e una gru in un ambiente cinematografico.",
      en: "A construction and heavy machinery concept featuring a truck and crane in a cinematic environment.",
    },
    year: "2026",
    theme: {
      name: "studio",
      accent: "#397BFF",
      palette: [
        { name: "Studio white", hex: "#F3F4F6" },
        { name: "Steel", hex: "#8A93A3" },
        { name: "Crane red", hex: "#C8372D" },
        { name: "Carbon", hex: "#16181D" },
      ],
    },
    cover: {
      kind: "image",
      src: "/media/industrial/cover.webp",
      alt: {
        it: "Gru a torre rossa che solleva un container nero su sfondo bianco",
        en: "Red tower crane lifting a black container against a white background",
      },
    },
    preview: {
      kind: "video",
      src: "/media/industrial/film.mp4",
      poster: "/media/industrial/film-poster.webp",
      alt: { it: "Animazione della gru che carica il container", en: "Animation of the crane loading the container" },
    },
    disciplines: { it: "Modellazione 3D, animazione, direzione artistica", en: "3D modelling, animation, art direction" },
    status: { it: "Concept · sito in sviluppo", en: "Concept · website in development" },
    intro: {
      it: "Le aziende industriali hanno prodotti e processi straordinari, ma spesso li raccontano con foto di cantiere poco leggibili. Questo concept usa il 3D per renderli chiari.",
      en: "Industrial companies have remarkable products and processes, but often show them through hard-to-read site photos. This concept uses 3D to make them clear.",
    },
    concept: {
      it: "Un ambiente da studio fotografico, bianco e pulito, dove gru e camion diventano oggetti leggibili come prodotti. Il movimento racconta un'operazione reale: il carico di un container.",
      en: "A clean, white photo-studio environment where crane and truck become as readable as products. The motion tells a real operation: loading a container.",
    },
    objectives: [
      { it: "Rendere comprensibile un'operazione tecnica in pochi secondi.", en: "Make a technical operation understandable in seconds." },
      { it: "Dare ai mezzi pesanti la cura visiva di un prodotto premium.", en: "Give heavy machinery the visual care of a premium product." },
      { it: "Creare asset riutilizzabili per sito, social e presentazioni.", en: "Create assets reusable across website, social and presentations." },
    ],
    direction: {
      it: "Fondo bianco infinito, ombre morbide e un unico colore forte: il rosso della gru. Le macchine sono modellate con proporzioni reali, senza esagerazioni da videogioco.",
      en: "An infinite white backdrop, soft shadows and a single strong colour: the crane's red. The machines are modelled with real proportions, without video-game exaggeration.",
    },
    gallery: [
      { src: "/media/industrial/crane-loading.webp", alt: { it: "La gru solleva il container", en: "The crane lifts the container" }, wide: true },
      { src: "/media/industrial/journey.webp", alt: { it: "Il camion in viaggio con il carico", en: "The truck travelling with its load" } },
      { src: "/media/industrial/journey-end.webp", alt: { it: "Arrivo a destinazione", en: "Arrival at destination" } },
      { src: "/media/industrial/truck-side.webp", alt: { it: "Vista laterale del camion", en: "Side view of the truck" }, wide: true },
    ],
    development: {
      it: "Gru, camion e container sono modellati in Blender e animati come una sequenza unica: le singole inquadrature diventano tavole tecniche per il sito.",
      en: "Crane, truck and container are modelled in Blender and animated as a single sequence: individual frames become technical plates for the website.",
    },
    motion: {
      media: {
        kind: "video",
        src: "/media/industrial/film.mp4",
        poster: "/media/industrial/film-poster.webp",
        alt: { it: "Sequenza animata della gru in Blender", en: "Animated crane sequence from Blender" },
      },
      text: {
        it: "La sequenza è renderizzata in Blender fotogramma per fotogramma e compressa in un video web di pochi kilobyte, ideale come apertura del sito.",
        en: "The sequence is rendered frame by frame in Blender and compressed into a web video of a few kilobytes, ideal as a website opener.",
      },
      details: [
        { k: { it: "Strumento", en: "Tool" }, v: { it: "Blender", en: "Blender" } },
        { k: { it: "Fotogrammi", en: "Frames" }, v: { it: "244 a 24 fps", en: "244 at 24 fps" } },
      ],
    },
    website: {
      it: "Il sito di questo concept è in sviluppo. Le animazioni e le tavole qui sopra sono gli asset definitivi che lo comporranno.",
      en: "The website for this concept is in development. The animations and plates above are the final assets it will be built from.",
    },
  },
  {
    slug: "vyro",
    index: "04",
    title: "VYRO",
    category: { it: "Prodotto · sito immersivo", en: "Product · immersive site" },
    summary: {
      it: "Una vetrina di prodotto premium: una presentazione animata cinematografica e un'esperienza web immersiva.",
      en: "A premium product showcase featuring a cinematic animated product presentation and immersive website experience.",
    },
    year: "2026",
    theme: {
      name: "volt",
      accent: "#9B7BFF",
      palette: [
        { name: "Black", hex: "#050506" },
        { name: "Bone", hex: "#E4E4DF" },
        { name: "Volt violet", hex: "#9B7BFF" },
        { name: "Electric", hex: "#397BFF" },
      ],
    },
    cover: {
      kind: "placeholder",
      label: "VYRO",
      alt: { it: "Wordmark VYRO", en: "VYRO wordmark" },
    },
    preview: {
      kind: "placeholder",
      label: "VYRO",
      alt: { it: "Wordmark VYRO", en: "VYRO wordmark" },
    },
    disciplines: { it: "Identità, motion, sviluppo web", en: "Identity, motion, web development" },
    status: { it: "Concept · demo online", en: "Concept · demo online" },
    intro: {
      it: "VYRO è un energy drink immaginario con un'attitudine precisa: \"Not made to blend in\". Il sito deve trasmettere energia senza diventare rumoroso.",
      en: "VYRO is a fictional energy drink with a clear attitude: \"Not made to blend in\". The site has to carry energy without becoming noisy.",
    },
    concept: {
      it: "Un lancio di prodotto trattato come un trailer: caricamento, rivelazione del marchio e una presentazione a scorrimento che accompagna il prodotto da un capitolo all'altro.",
      en: "A product launch treated like a trailer: loading, brand reveal and a scroll-driven presentation that carries the product from one chapter to the next.",
    },
    objectives: [
      { it: "Dare carattere a una marca nuova fin dal primo secondo.", en: "Give a new brand character from the very first second." },
      { it: "Usare il movimento come parte dell'identità, non come decorazione.", en: "Use motion as part of the identity, not as decoration." },
      { it: "Mantenere il sito veloce anche con animazioni intense.", en: "Keep the site fast even with intense animation." },
    ],
    direction: {
      it: "Nero profondo, tipografia tagliata e spigolosa, contrasti netti. Il colore arriva a lampi, mai come sfondo.",
      en: "Deep black, cut and angular typography, hard contrast. Colour arrives in flashes, never as a background.",
    },
    gallery: [],
    development: {
      it: "Il wordmark spezzato nasce dal claim: lettere che non si allineano, come un marchio che rifiuta di confondersi. Le immagini definitive del prodotto verranno aggiunte qui.",
      en: "The broken wordmark comes from the claim: letters that refuse to line up, like a brand that won't blend in. The final product visuals will be added here.",
    },
    website: {
      it: "La demo online mostra caricamento, rivelazione del marchio e la presentazione a scorrimento. È un concept dimostrativo, non un prodotto in vendita.",
      en: "The online demo shows the loading sequence, brand reveal and scroll-driven presentation. It is a demonstration concept, not a product on sale.",
    },
    demo: "https://vyro-website-snowy.vercel.app",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
