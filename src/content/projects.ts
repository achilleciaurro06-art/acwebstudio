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
  theme: { name: "dusk" | "olive" | "alpine" | "ice"; accent: string; palette: { name: string; hex: string }[] };
  cover: Media;
  /** Large preview shown in the selected-work list. */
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
  /** Real frames of the live demo, captured from the published site. */
  site: { src: string; caption: L }[];
  /** Honest notes on how the visuals were made and what is fictional. */
  credits: L;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "ponente",
    index: "01",
    title: "Ponente",
    category: { it: "Architettura · sito a scorrimento cinematografico", en: "Architecture · cinematic scroll site" },
    summary: {
      it: "Prototipo di sito per una torre residenziale di 46 piani sul mare: la torre si compone mentre scorri.",
      en: "A website prototype for a 46-storey residential tower by the sea: the tower assembles as you scroll.",
    },
    year: "2026",
    theme: {
      name: "dusk",
      accent: "#F0B383",
      palette: [
        { name: "Dusk", hex: "#C5B3CF" },
        { name: "Amber", hex: "#F0B383" },
        { name: "Stone", hex: "#E6DFD3" },
        { name: "Concrete", hex: "#2B2927" },
      ],
    },
    cover: {
      kind: "image",
      src: "/media/ponente/cover.webp",
      alt: {
        it: "Corona della torre Ponente con il telaio bianco illuminato al tramonto, il mare sullo sfondo (immagine generata con AI)",
        en: "The crown of the Ponente tower with its white frame lit at sunset, the sea behind (AI-generated image)",
      },
    },
    preview: {
      kind: "video",
      src: "/media/ponente/film.mp4",
      poster: "/media/ponente/film-poster.webp",
      alt: { it: "La torre si compone pannello dopo pannello (video generato con AI)", en: "The tower assembles panel by panel (AI-generated video)" },
    },
    disciplines: { it: "Direzione artistica, video AI, sviluppo web", en: "Art direction, AI video, web development" },
    status: { it: "Prototipo · demo online", en: "Prototype · demo online" },
    intro: {
      it: "Ponente è una torre residenziale di vetro, sola in un parco piatto davanti al mare. Nome, edificio e contenuti sono di fantasia: il prototipo mostra come presentare un progetto immobiliare prima che esista.",
      en: "Ponente is a glass residential tower standing alone in a flat park facing the sea. Its name, building and content are fictional: the prototype shows how to present a development before it exists.",
    },
    concept: {
      it: "Lo scroll diventa il cantiere: scorrendo, la torre sale dal prato fino alla corona, piano dopo piano, con un contatore che segue la costruzione. Poi il sito rallenta e racconta l'edificio per materiali: vetro, terrazza, corona.",
      en: "Scrolling becomes the building site: as you scroll, the tower rises from the lawn to its crown, floor by floor, with a counter following the construction. Then the site slows down and tells the building through its materials: glass, terrace, crown.",
    },
    objectives: [
      { it: "Far vivere la costruzione di un edificio in pochi secondi di scroll.", en: "Let visitors live through a building's construction in a few seconds of scrolling." },
      { it: "Dare a un progetto ancora sulla carta la presenza di un'opera finita.", en: "Give a project still on paper the presence of a finished building." },
      { it: "Portare il visitatore fino alla richiesta di una visita privata.", en: "Lead visitors through to requesting a private viewing." },
    ],
    direction: {
      it: "\"Precisione architettonica\": una sola famiglia di caratteri, titoli larghi e pesanti, linee da un pixel e nessun angolo arrotondato. La luce fa il resto: fasci inclinati, sezioni in cemento scuro e pietra chiara, mai bianco o nero piatto.",
      en: "\"Architectural precision\": a single typeface, wide heavy headlines, one-pixel lines and no rounded corners. Light does the rest: angled shafts, sections in dark concrete and pale stone, never flat white or black.",
    },
    gallery: [
      { src: "/media/ponente/fronte.webp", alt: { it: "La torre vista di fronte, con il parco e il mare (AI)", en: "The tower seen head-on, with the park and the sea (AI)" } },
      { src: "/media/ponente/facciata.webp", alt: { it: "Dettaglio della facciata vetrata (AI)", en: "Detail of the glazed façade (AI)" } },
      { src: "/media/ponente/base.webp", alt: { it: "L'ingresso al piano terra (AI)", en: "The ground-floor entrance (AI)" }, wide: true },
      { src: "/media/ponente/basso.webp", alt: { it: "La torre vista dal basso (AI)", en: "The tower seen from below (AI)" } },
      { src: "/media/ponente/cantiere.webp", alt: { it: "La torre in costruzione (AI)", en: "The tower under construction (AI)" } },
    ],
    development: {
      it: "Le immagini della torre sono generate con Google Flow partendo da una stessa vista frontale, così l'edificio resta coerente in ogni inquadratura. Sono immagini illustrative, non render di un progetto reale.",
      en: "The tower images were generated with Google Flow from a single front-view reference, so the building stays consistent in every shot. They are illustrative images, not renders of a real project.",
    },
    motion: {
      media: {
        kind: "video",
        src: "/media/ponente/film.mp4",
        poster: "/media/ponente/film-poster.webp",
        alt: { it: "Video della torre che si compone, generato con AI", en: "Video of the tower assembling, generated with AI" },
      },
      text: {
        it: "Il video di dieci secondi è generato con AI. Sul sito non viene riprodotto: è scomposto in fotogrammi che il canvas disegna seguendo lo scroll, fondendo i fotogrammi vicini per un movimento senza scatti.",
        en: "The ten-second video is AI-generated. The site doesn't play it: it is split into frames that a canvas draws as you scroll, blending neighbouring frames so the motion never stutters.",
      },
      details: [
        { k: { it: "Origine", en: "Source" }, v: { it: "Google Flow, video AI", en: "Google Flow, AI video" } },
        { k: { it: "Sul sito", en: "On the site" }, v: { it: "477 fotogrammi a 48 fps, guidati dallo scroll", en: "477 frames at 48 fps, driven by scroll" } },
        { k: { it: "Mobile", en: "Mobile" }, v: { it: "Set leggero da 240 fotogrammi", en: "Lighter 240-frame set" } },
      ],
    },
    website: {
      it: "Un sito in una sola pagina, senza framework: sequenza della torre, edificio, materiali, galleria a scorrimento orizzontale, residenze e visita privata. Il pulsante della visita è dimostrativo.",
      en: "A single-page site with no framework: tower sequence, building, materials, a horizontally scrolling gallery, residences and private viewing. The viewing button is for demonstration only.",
    },
    site: [
      { src: "/media/ponente/site-0.webp", caption: { it: "Apertura: il titolo sopra il lotto vuoto", en: "Opening: the title over the empty plot" } },
      { src: "/media/ponente/site-1.webp", caption: { it: "La torre si compone durante lo scroll", en: "The tower assembles while scrolling" } },
      { src: "/media/ponente/site-3.webp", caption: { it: "Materia: il vetro", en: "Materials: the glass" } },
      { src: "/media/ponente/site-4.webp", caption: { it: "Galleria \"Dal prato al cielo\"", en: "Gallery \"From lawn to sky\"" } },
    ],
    credits: {
      it: "Progetto e contenuti di fantasia. Video e immagini della torre generati con AI (Google Flow) a scopo illustrativo; alcune foto di architettura nella demo sono di Unsplash, con i crediti nel sito.",
      en: "Fictional project and content. Tower video and images generated with AI (Google Flow) for illustration; some architecture photos in the demo come from Unsplash and are credited on the site.",
    },
    demo: "https://ponente-two.vercel.app",
  },
  {
    slug: "vyro",
    index: "02",
    title: "VYRO",
    category: { it: "Prodotto · Blender + esperienza 3D", en: "Product · Blender + 3D experience" },
    summary: {
      it: "Una lattina di energy drink modellata in Blender e un sito in cui cade, gira e atterra seguendo lo scroll.",
      en: "An energy drink can modelled in Blender and a site where it falls, spins and lands as you scroll.",
    },
    year: "2026",
    theme: {
      name: "olive",
      accent: "#B8C79A",
      palette: [
        { name: "Field olive", hex: "#8A9373" },
        { name: "Aluminium", hex: "#C9CCCF" },
        { name: "Citrus", hex: "#CFE3A2" },
        { name: "Black", hex: "#050506" },
      ],
    },
    cover: {
      kind: "image",
      src: "/media/vyro/cover.webp",
      alt: {
        it: "Lattina VYRO verde oliva con condensa accanto a un bicchiere con ghiaccio, render Blender",
        en: "Olive-green VYRO can with condensation next to a glass with ice, Blender render",
      },
    },
    preview: {
      kind: "image",
      src: "/media/vyro/cover.webp",
      alt: { it: "Lattina e bicchiere VYRO, render Blender", en: "VYRO can and glass, Blender render" },
    },
    disciplines: { it: "Packaging 3D, identità, sviluppo web 3D", en: "3D packaging, identity, 3D web development" },
    status: { it: "Concept · demo online", en: "Concept · demo online" },
    intro: {
      it: "VYRO è un energy drink immaginario da 500 ml con un'attitudine precisa: \"Not made to blend in\". Lattina, etichetta, bicchiere e sito sono stati progettati insieme, come un unico lancio di prodotto.",
      en: "VYRO is a fictional 500 ml energy drink with a clear attitude: \"Not made to blend in\". Can, label, glass and website were designed together, as a single product launch.",
    },
    concept: {
      it: "Il prodotto è il protagonista assoluto. Nel buio la lattina cade in una spirale stretta, si ferma, atterra accanto al bicchiere e si assesta con un piccolo rimbalzo; intorno, gli ingredienti della formula concept compaiono uno alla volta.",
      en: "The product is the absolute protagonist. In the dark, the can falls in a tight spiral, slows, lands next to the glass and settles with a small bounce; around it, the concept formula's ingredients appear one at a time.",
    },
    objectives: [
      { it: "Rendere un prodotto credibile senza un servizio fotografico.", en: "Make a product credible without a photo shoot." },
      { it: "Legare ogni movimento della lattina allo scroll, senza animazioni automatiche.", en: "Tie every movement of the can to scrolling, with no autoplaying animation." },
      { it: "Costruire un'identità forte: logo, etichetta a 360° e claim.", en: "Build a strong identity: logo, 360° label and claim." },
    ],
    direction: {
      it: "Verde militare opaco, alluminio e condensa. Grafica tecnica sull'etichetta, tipografia squadrata e un solo colore acceso: il citrino della bevanda nel bicchiere.",
      en: "Matte military green, aluminium and condensation. Technical graphics on the label, squared typography and a single bright colour: the citrus of the drink in the glass.",
    },
    gallery: [
      { src: "/media/vyro/turntable.webp", alt: { it: "La lattina su otto angolazioni, render Blender", en: "The can from eight angles, Blender render" }, wide: true },
      { src: "/media/vyro/can-front.webp", alt: { it: "Fronte della lattina con il marchio", en: "Front of the can with the wordmark" } },
      { src: "/media/vyro/turn-135.webp", alt: { it: "Retro dell'etichetta con la formula concept", en: "Back of the label with the concept formula" } },
    ],
    development: {
      it: "Texture, modelli, scene e file per il web sono generati da uno script Blender: lattina di 66 × 168 mm, circa 64.000 triangoli, etichetta con mappe base color, ORM e normal. I valori nutrizionali e il codice a barre sono segnaposto di fantasia.",
      en: "Textures, models, scenes and web files are generated by a Blender script: a 66 × 168 mm can of about 64,000 triangles, with base colour, ORM and normal maps on the label. Nutrition values and the barcode are fictional placeholders.",
    },
    motion: {
      media: {
        kind: "image",
        src: "/media/vyro/site-2.webp",
        alt: { it: "La lattina in rotazione tra i tre pilastri del marchio, fotogramma dal sito", en: "The can spinning between the brand's three pillars, frame from the site" },
      },
      text: {
        it: "La sequenza è una coreografia unica divisa per intervalli di scroll: caduta a spirale con due capriole, discesa sul piano, contatto e rimbalzo, inquadratura pubblicitaria e scena finale con gocce e bollicine.",
        en: "The sequence is a single choreography split into scroll ranges: a spiral fall with two flips, descent onto the surface, contact and bounce, an advertising shot and a final scene with drops and bubbles.",
      },
      details: [
        { k: { it: "Modelli", en: "Models" }, v: { it: "Blender → GLB", en: "Blender → GLB" } },
        { k: { it: "Tempo reale", en: "Real time" }, v: { it: "React Three Fiber, shader su misura", en: "React Three Fiber, custom shaders" } },
      ],
    },
    website: {
      it: "Il sito è in React e TypeScript con React Three Fiber. Vetro, bevanda, ghiaccio e gocce usano shader leggeri scritti su misura, e chi non può caricare il 3D vede immagini statiche.",
      en: "The site is built in React and TypeScript with React Three Fiber. Glass, drink, ice and drops use lightweight custom shaders, and visitors who can't load 3D see still images instead.",
    },
    site: [
      { src: "/media/vyro/site-0.webp", caption: { it: "Apertura: \"Not made to blend in\"", en: "Opening: \"Not made to blend in\"" } },
      { src: "/media/vyro/site-1.webp", caption: { it: "Gli ingredienti della formula concept", en: "The concept formula's ingredients" } },
      { src: "/media/vyro/site-3.webp", caption: { it: "L'inquadratura pubblicitaria", en: "The advertising shot" } },
      { src: "/media/vyro/site-4.webp", caption: { it: "Chiusura del sito", en: "The site's closing scene" } },
    ],
    credits: {
      it: "Prodotto di fantasia. Lattina, bicchiere ed etichetta modellati e renderizzati in Blender; formula, valori nutrizionali e codice a barre sono segnaposto.",
      en: "Fictional product. Can, glass and label modelled and rendered in Blender; formula, nutrition values and barcode are placeholders.",
    },
    demo: "https://vyro-website-snowy.vercel.app",
  },
  {
    slug: "vetta",
    index: "03",
    title: "Vetta",
    category: { it: "Prodotto · 3D in tempo reale", en: "Product · real-time 3D" },
    summary: {
      it: "Una maschera da sci in cima al Monte Rosa: un'esperienza 3D in cui la camera scopre il prodotto mentre scorri.",
      en: "A pair of ski goggles at the top of Monte Rosa: a 3D experience where the camera discovers the product as you scroll.",
    },
    year: "2026",
    theme: {
      name: "alpine",
      accent: "#4A5BFF",
      palette: [
        { name: "Snow", hex: "#EEF2F7" },
        { name: "Glacier sky", hex: "#9DB3CE" },
        { name: "Lens violet", hex: "#6B5CFF" },
        { name: "Frame black", hex: "#111317" },
      ],
    },
    cover: {
      kind: "image",
      src: "/media/vetta/cover.webp",
      alt: {
        it: "Primo piano della maschera da sci con la lente specchiata viola e blu che riflette le montagne, fotogramma dal sito",
        en: "Close-up of the ski goggles with a violet-blue mirror lens reflecting the mountains, frame from the site",
      },
    },
    preview: {
      kind: "image",
      src: "/media/vetta/frame-1.webp",
      alt: { it: "La maschera VETTA sulla neve, fotogramma dal sito", en: "The VETTA goggles on the snow, frame from the site" },
    },
    disciplines: { it: "Modellazione 3D, ambiente, sviluppo WebGL", en: "3D modelling, environment, WebGL development" },
    status: { it: "Concept · demo online", en: "Concept · demo online" },
    intro: {
      it: "VETTA 4634 è una maschera da sci immaginaria; il nome è un segnaposto che richiama i 4634 metri della Punta Dufour. La pagina porta il prodotto dove deve funzionare: sulla neve, in alta quota.",
      en: "VETTA 4634 is a fictional pair of ski goggles; the name is a placeholder that nods to the 4,634 m of the Dufourspitze. The page takes the product where it has to perform: on the snow, at altitude.",
    },
    concept: {
      it: "Cinque scene, un'unica ripresa continua: dalla vetta al primo piano della lente, poi i dettagli tecnici con note che seguono i punti del modello, fino all'ultima inquadratura con la maschera sospesa davanti alle montagne.",
      en: "Five scenes, one continuous shot: from the summit to a close-up of the lens, then the technical details with notes that track points on the model, through to the final shot with the goggles floating in front of the mountains.",
    },
    objectives: [
      { it: "Mostrare un prodotto in 3D reale, non in un video.", en: "Show the product in true real-time 3D, not a video." },
      { it: "Ambientarlo in un paesaggio vero e riconoscibile.", en: "Set it in a real, recognisable landscape." },
      { it: "Restare fluido anche su computer e telefoni comuni.", en: "Stay smooth on ordinary computers and phones." },
    ],
    direction: {
      it: "Neve, luce fredda di mezzogiorno e un solo accento di colore: la lente specchiata con sfumatura dal viola al blu. Tipografia larga e decisa, con le parole chiave in blu.",
      en: "Snow, cold midday light and a single accent of colour: the mirror lens fading from violet to blue. Wide, confident typography, with key words in blue.",
    },
    gallery: [
      { src: "/media/vetta/frame-0.webp", alt: { it: "La vetta con la maschera appoggiata sulla neve", en: "The summit with the goggles resting on the snow" }, wide: true },
      { src: "/media/vetta/frame-2.webp", alt: { it: "La lente che riflette il Monte Rosa", en: "The lens reflecting Monte Rosa" } },
      { src: "/media/vetta/frame-3.webp", alt: { it: "Telaio, schiuma e cinghia", en: "Frame, foam and strap" } },
      { src: "/media/vetta/frame-4.webp", alt: { it: "La cinghia con il motivo topografico", en: "The strap with its topographic pattern" } },
      { src: "/media/vetta/frame-5.webp", alt: { it: "La maschera sospesa davanti alle montagne", en: "The goggles floating in front of the mountains" } },
    ],
    development: {
      it: "Maschera e neve della vetta sono modellate in Blender con script, poi esportate per il web. Le immagini qui sopra sono fotogrammi della scena 3D del sito pubblicato, senza i testi della pagina.",
      en: "The goggles and the summit snow are modelled in Blender with scripts, then exported for the web. The images above are frames of the published site's 3D scene, without the page text.",
    },
    motion: {
      media: {
        kind: "image",
        src: "/media/vetta/panorama.webp",
        alt: { it: "Panorama del Monte Rosa renderizzato in Blender da dati altimetrici reali", en: "Monte Rosa panorama rendered in Blender from real elevation data" },
      },
      text: {
        it: "Il panorama a 360° del Monte Rosa è renderizzato in Blender partendo da dati altimetrici reali, visto dalla zona del Gornergrat. Luce e ombre sulla neve sono precalcolate in Cycles; quando lo scroll si ferma, l'immagine si affina sommando più campioni.",
        en: "The 360° Monte Rosa panorama is rendered in Blender from real elevation data, seen from around the Gornergrat. Light and shadow on the snow are baked in Cycles; when scrolling stops, the image sharpens by accumulating more samples.",
      },
      details: [
        { k: { it: "Pipeline", en: "Pipeline" }, v: { it: "Blender → GLB → Three.js", en: "Blender → GLB → Three.js" } },
        { k: { it: "Regia", en: "Direction" }, v: { it: "GSAP ScrollTrigger", en: "GSAP ScrollTrigger" } },
        { k: { it: "Terreno", en: "Terrain" }, v: { it: "SRTM ed EU-DEM (Copernicus)", en: "SRTM and EU-DEM (Copernicus)" } },
      ],
    },
    website: {
      it: "Il sito sceglie da solo un profilo di qualità in base al dispositivo e riduce la risoluzione della scena solo mentre scorri, per tornare nitido appena ti fermi.",
      en: "The site picks a quality profile for each device on its own and lowers the scene's resolution only while you scroll, returning to full sharpness as soon as you stop.",
    },
    site: [
      { src: "/media/vetta/site-0.webp", caption: { it: "Scena 1: \"Built for the extreme\"", en: "Scene 1: \"Built for the extreme\"" } },
      { src: "/media/vetta/site-1.webp", caption: { it: "Scena 2: la lente", en: "Scene 2: the lens" } },
      { src: "/media/vetta/site-2.webp", caption: { it: "Scena 3: i dettagli tecnici", en: "Scene 3: the technical details" } },
      { src: "/media/vetta/site-4.webp", caption: { it: "Scena 5: chiusura", en: "Scene 5: closing" } },
    ],
    credits: {
      it: "Prodotto e nome di fantasia. Altimetria: Terrain Tiles (AWS Open Data), da SRTM ed EU-DEM (Copernicus). Texture di roccia, neve e cielo: Poly Haven (CC0).",
      en: "Fictional product and name. Elevation: Terrain Tiles (AWS Open Data), from SRTM and EU-DEM (Copernicus). Rock, snow and sky textures: Poly Haven (CC0).",
    },
    demo: "https://vetta-4634.vercel.app",
  },
  {
    slug: "nova",
    index: "04",
    title: "NOVA",
    category: { it: "Prodotto · Blender + sito immersivo", en: "Product · Blender + immersive site" },
    summary: {
      it: "NØVA, una borraccia smart immaginaria: film di prodotto in Blender e un sito di lancio immersivo.",
      en: "NØVA, a fictional smart bottle: a Blender product film and an immersive launch site.",
    },
    year: "2026",
    theme: {
      name: "ice",
      accent: "#B9D9FF",
      palette: [
        { name: "Graphite", hex: "#0B0F17" },
        { name: "Midnight", hex: "#111C30" },
        { name: "Electric blue", hex: "#397BFF" },
        { name: "Ice", hex: "#B9D9FF" },
      ],
    },
    cover: {
      kind: "image",
      src: "/media/nova/cover.webp",
      alt: {
        it: "Borraccia nera con anello luminoso blu e display della temperatura su una base riflettente",
        en: "Black bottle with a glowing blue ring and temperature display on a reflective base",
      },
    },
    preview: {
      kind: "video",
      src: "/media/nova/film.mp4",
      poster: "/media/nova/film-poster.webp",
      alt: { it: "Film di prodotto della borraccia NØVA", en: "Product film of the NØVA bottle" },
    },
    disciplines: { it: "Modellazione 3D, animazione, sviluppo web", en: "3D modelling, animation, web development" },
    status: { it: "Concept · demo online", en: "Concept · demo online" },
    intro: {
      it: "NØVA è una borraccia smart immaginata dallo studio: guaina in titanio, anello luminoso che ricorda quando bere e un display della temperatura. Un oggetto tecnico che deve sembrare desiderabile prima ancora di essere spiegato.",
      en: "NØVA is a smart bottle imagined by the studio: a titanium sleeve, a light ring that reminds you to drink and a temperature display. A technical object that has to feel desirable before it is even explained.",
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
      { src: "/media/nova/exploded.webp", alt: { it: "Vista esplosa dei componenti della borraccia", en: "Exploded view of the bottle components" }, wide: true },
      { src: "/media/nova/cap.webp", alt: { it: "Primo piano del tappo", en: "Close-up of the cap" } },
      { src: "/media/nova/display.webp", alt: { it: "Display della temperatura", en: "Temperature display" } },
      { src: "/media/nova/ring.webp", alt: { it: "Anello luminoso", en: "Light ring" } },
      { src: "/media/nova/profile.webp", alt: { it: "Profilo laterale", en: "Side profile" } },
      { src: "/media/nova/atmos.webp", alt: { it: "Inquadratura d'atmosfera", en: "Atmospheric shot" }, wide: true },
    ],
    development: {
      it: "Ogni immagine è renderizzata dallo stesso file Blender: viste esplose, dettagli e inquadrature d'atmosfera condividono materiali e luci, così il prodotto resta coerente in ogni pagina.",
      en: "Every still is rendered from the same Blender file: exploded views, details and atmospheric shots share materials and lights, so the product stays consistent on every page.",
    },
    motion: {
      media: {
        kind: "video",
        src: "/media/nova/film.mp4",
        poster: "/media/nova/film-poster.webp",
        alt: { it: "Film di prodotto NØVA renderizzato in Blender", en: "NØVA product film rendered in Blender" },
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
      it: "Il sito di lancio usa il film come apertura e i render come capitoli a scorrimento: design, prestazioni, atmosfera e preordine dimostrativo.",
      en: "The launch site uses the film as its opening and the renders as scroll-driven chapters: design, performance, atmosphere and a demonstration pre-order.",
    },
    site: [
      { src: "/media/nova/site-0.webp", caption: { it: "Apertura: \"The future of water\"", en: "Opening: \"The future of water\"" } },
      { src: "/media/nova/site-1.webp", caption: { it: "Il film di prodotto", en: "The product film" } },
      { src: "/media/nova/site-2.webp", caption: { it: "\"One sleeve\": il titanio", en: "\"One sleeve\": the titanium" } },
    ],
    credits: {
      it: "Prodotto di fantasia: prezzo, specifiche e preordine del sito sono dimostrativi. Film e immagini renderizzati in Blender.",
      en: "Fictional product: the site's price, specifications and pre-order are for demonstration. Film and stills rendered in Blender.",
    },
    demo: "https://nova-water-five.vercel.app",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
