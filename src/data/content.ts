// Contenuti reali estratti da https://elitenutritioncenter.it/ (testi, recensioni, prezzi, contatti, video)

export const brand = {
  name: "Elite Nutrition Center",
  logo: "/images/brand/logo.png",
};

export const contact = {
  address: "Via degli Emigrati, 1",
  cap: "83030",
  city: "Pratola Serra, Avellino, Italia",
  coords: { lat: 40.9817568, lng: 14.852465 },
  phone: "+39 351 49 67 320",
  phoneHref: "tel:+393514967320",
  email: "info@elitenutritioncenter.it",
  piva: "P.IVA 03184030645",
  aa: "AA_ 100643",
  socials: {
    facebook: "https://www.facebook.com/people/Elite-nutrition-center/61559829269417/",
    instagram: "https://www.instagram.com/elitenutritioncenter",
    youtube: "https://www.youtube.com/@EliteNutritionCenter",
  },
  legal: {
    privacy: "https://elitenutritioncenter.it/privacy-policy/",
    cookie: "https://elitenutritioncenter.it/cookie-policy/",
    condizioniGenerali: "https://elitenutritioncenter.it/condizioni-generali-duso/",
    condizioniVendita: "https://elitenutritioncenter.it/termini-e-condizioni-di-vendita/",
  },
};

export const hero = {
  eyebrow: "Nutrizione personalizzata · Pratola Serra (AV)",
  headline: "Il metodo professionale per aumentare massa muscolare e migliorare le performance atletiche",
  sub: "In un mondo pieno di soluzioni improvvisate, Elite Nutrition Center nasce per chi vuole un percorso reale e professionale.",
  ctaPrimary: { label: "Inizia ora", href: "#pacchetti" },
  ctaSecondary: { label: "Prenota una consulenza", href: "#contatti" },
  stats: [
    { value: "500+", label: "percorsi seguiti", suffix: "" },
    { value: "4.9", label: "recensioni clienti", suffix: "/5" },
    { value: "7", label: "piano pronto in", suffix: "gg" },
  ],
};

export const paths = [
  {
    id: "performance",
    title: "Performance & Massa",
    icon: "dumbbell",
    description: "Per chi vuole aumentare massa muscolare e migliorare le performance atletiche con un piano su misura.",
    bullets: [
      "Piano alimentare personalizzato per la crescita muscolare",
      "Allenamento su misura, integrato al piano nutrizionale",
      "Monitoraggio settimanale dei progressi e dei carichi",
      "Supporto diretto per aggiustare la strategia in corsa",
    ],
    // dato indicativo, da sostituire con una statistica reale verificata
    stat: { value: "+3kg", label: "massa magra media in 12 settimane*" },
  },
  {
    id: "trasformazione",
    title: "Trasformazione & Benessere",
    icon: "leaf",
    description: "Per chi vuole dimagrire, sentirsi meglio e ritrovare equilibrio tra alimentazione e vita quotidiana.",
    bullets: [
      "Piano alimentare su misura, senza diete standard",
      "Approccio che considera anche l'aspetto mentale",
      "Analisi foto e progressi ogni 2 settimane",
      "Percorso pensato per risultati duraturi, non lampo",
    ],
    // dato indicativo, da sostituire con una statistica reale verificata
    stat: { value: "-8%", label: "grasso corporeo medio in 12 settimane*" },
  },
];

export const method = {
  eyebrow: "Metodo ELITE",
  title: "Raggiungi i tuoi obiettivi con un programma su misura realizzato per te.",
  description:
    "Il metodo garantito per trasformare il tuo corpo e ottenere risultati concreti. Con il nostro coaching, tutto è pensato per semplificare il tuo percorso verso la migliore versione di te. Nessuna sorpresa, nessun costo nascosto: paghi solo una volta, e ricevi tutto ciò di cui hai bisogno per raggiungere i tuoi obiettivi.",
  steps: [
    { title: "Scegli il piano perfetto per te", detail: "Bronze, Silver o Gold: scegli la durata e il livello di supporto più adatti al tuo obiettivo." },
    { title: "Questionario e Onboarding Call", detail: "Compila il questionario e prenota la tua chiamata iniziale con la nutrizionista." },
    { title: "Piano personalizzato in 7 giorni", detail: "Ricevi il tuo piano alimentare e di allenamento su misura, pronto in una settimana." },
    { title: "Monitoraggio settimanale", detail: "Check periodici, supporto continuo e aggiustamenti: azione = risultati." },
  ],
  guarantee: "La nostra garanzia: risultati o rimborso totale.",
};

export const gymLink = "https://elite-motion-identity.vercel.app/";
// Foto reale di una palestra partner — usata solo qui, in nessun'altra sezione del sito.
export const gymPhoto = "/images/palestre/gym-hero.jpg";

export const gyms = [
  {
    id: "pratola-serra",
    name: "Elite Gym Pratola Serra",
    city: "Pratola Serra (AV)",
    address: "Via degli Emigrati, 1 — Pratola Serra, 83030 AV",
    description: "La palestra partner a due passi dal centro nutrizionale: affianca al tuo piano alimentare un percorso di allenamento seguito da professionisti.",
  },
  {
    id: "montemiletto",
    name: "Elite Gym Montemiletto",
    city: "Montemiletto (AV)",
    address: "Montemiletto, Avellino",
    description: "La seconda palestra affiliata al brand ELITE, per chi si trova in zona Montemiletto e vuole unire nutrizione e allenamento nello stesso metodo.",
  },
];

// Prima/Dopo: percorsi di 2 clienti reali. Ogni foto originale del cliente era già un
// composito "prima a sinistra / dopo a destra"; il cliente 2 è tagliato dalle due
// metà pulite di quel composito. Il cliente 1 (Carmine) usa due foto reali distinte.
// Tutte le foto sono state processate con scripts/process-photo-pair.py: sfondo
// rimosso (rembg/u2net), soggetto ricomposto su sfondo navy con glow teal soffuso,
// upscale 1.6x + unsharp mask. Corpo/pelle del soggetto non vengono mai alterati.
//
// NOTA PER CHI CARICA NUOVE FOTO: parti sempre dall'originale alla risoluzione più
// alta disponibile (minimo 1200px sul lato corto, mai screenshot/export già
// compressi da chat o social), poi rilancia scripts/process-photo-pair.py per
// ottenere lo stesso trattamento sfondo/qualità delle foto esistenti.
type Angle = { label: string; prima: string; dopo: string };

export const beforeAfter: { id: string; label: string; angles: Angle[] }[] = [
  {
    id: "cliente-1",
    label: "Percorso Cliente 1",
    angles: [
      { label: "Frontale", prima: "/images/gallery/carmine_Frontale_prima_clean.jpg", dopo: "/images/gallery/carmine_Frontale_dopo_clean.jpg" },
      { label: "Laterale", prima: "/images/gallery/carmine_Laterale_prima_clean.jpg", dopo: "/images/gallery/carmine_Laterale_dopo_clean.jpg" },
      { label: "Posteriore", prima: "/images/gallery/carmine_Posteriore_prima_clean.jpg", dopo: "/images/gallery/carmine_Posteriore_dopo_clean.jpg" },
    ],
  },
  {
    id: "cliente-2",
    label: "Percorso Cliente 2",
    angles: [
      { label: "Frontale", prima: "/images/gallery/3_Frontale_prima_clean.jpg", dopo: "/images/gallery/3_Frontale_dopo_clean.jpg" },
      { label: "Laterale", prima: "/images/gallery/3_Laterale_prima_clean.jpg", dopo: "/images/gallery/3_Laterale_dopo_clean.jpg" },
      { label: "Posteriore", prima: "/images/gallery/3_Posteriore_prima_clean.jpg", dopo: "/images/gallery/3_Posteriore_dopo_clean.jpg" },
    ],
  },
];

export const reviews = [
  {
    name: "Giusy",
    title: "Mi sento a mio agio!",
    rating: 5,
    text: "Ho conosciuto la Dottoressa Sara circa 1 anno fa ed è davvero una persona umile e disponibile sia dal punto di vista umano che lavorativo. Proprio con lei ho iniziato il mio primo percorso di alimentazione e non posso che ritenermi più che soddisfatta. È stata in grado di capire le mie esigenze aiutandomi non solo da un punto di vista fisico ma anche mentale. Inoltre lei mi segue anche dal punto di vista sportivo riuscendo così a compensare entrambe le cose e facendo equilibrare il tutto. Super consigliata!!!",
  },
  {
    name: "Piera",
    title: "Servizio ottimo!!!",
    rating: 5,
    text: "Disponibilità h24!! Mi sto trovando benissimo!!!!",
  },
  {
    name: "Carolina",
    title: "Professionalità!!!",
    rating: 5,
    text: "Mi sono sentita subito a mio agio, le spiegazioni precise e dettagliate. La Dottoressa è davvero gentile e disponibile, ci sono sicuramente tutti i presupposti per un percorso di cambiamento. Consigliatissimo!",
  },
  {
    name: "Filomena",
    title: "Ho trovato un'amica!",
    rating: 5,
    text: "Professionalità ed efficacia del trattamento proposto sono alla base di una scrupolosa visita. Cordiale ed empatica, la dott.ssa riesce a fare nel suo studio un colloquio attento alle esigenze del paziente.",
  },
];

// Video reali dal canale YouTube collegato (elitenutritioncenter.it/testimonianze/)
export const videoTestimonials = [
  { id: "v5UIRKfiMcE", title: "Testimonianza di Carmine: la mia evoluzione con Elite Nutrition Center" },
  { id: "oH-JOTu-xh4", title: "Testimonianza di Rita: la mia trasformazione con Elite Nutrition Center" },
  { id: "9EKSHA--MJk", title: "Testimonianza di Valentino: come ho raggiunto i miei obiettivi con Elite Nutrition Center" },
];

// Prezzi e feature reali dai pacchetti coaching (shop attuale)
export const packages = [
  {
    id: "bronze",
    name: "Pacchetto Bronze",
    price: 129,
    duration: "30 giorni",
    tagline: "Ideale per iniziare senza confusione. Massimo risultato col minimo rischio.",
    featured: false,
    features: [
      "Piano alimentare personalizzato",
      "Allenamento su misura (home/gym)",
      "Integrazione (opzionale)",
      "1 videochiamata iniziale",
      "1 check dopo 30 giorni",
      "Supporto via WhatsApp",
    ],
  },
  {
    id: "silver",
    name: "Pacchetto Silver",
    price: 249,
    duration: "60 giorni",
    tagline: "Il percorso più scelto per costruire un cambiamento solido.",
    featured: true,
    features: [
      "Piano alimentare personalizzato",
      "Allenamento su misura (home/gym)",
      "1 videochiamata iniziale",
      "2 check mensili",
      "Supporto via WhatsApp (entro 24h)",
      "Analisi foto e progressi ogni 2 settimane",
    ],
  },
  {
    id: "gold",
    name: "Pacchetto Gold",
    price: 299,
    duration: "90 giorni",
    tagline: "Il percorso completo per trasformazioni durature.",
    featured: false,
    features: [
      "Piano alimentare personalizzato",
      "Allenamento su misura (home/gym)",
      "1 videochiamata iniziale",
      "2 check mensili",
      "Supporto via WhatsApp (entro 24h)",
      "Analisi foto e progressi ogni 2 settimane",
    ],
  },
];

// Catalogo prodotti — coerente col posizionamento del brand (coaching nutrizionale),
// non presente sullo shop reale attuale che vende solo i pacchetti di coaching sopra.
export const featuredProducts = [
  {
    id: "whey-elite",
    name: "ELITE Whey Protein",
    category: "Proteine in polvere",
    description: "Proteine del siero del latte isolate, 24g per dose, per il recupero muscolare post-allenamento.",
    price: 34.9,
    shape: "tub" as const,
    color: "#17b8a6",
  },
  {
    id: "bar-elite",
    name: "ELITE Protein Bar",
    category: "Barrette proteiche",
    description: "Barretta proteica 20g, basso indice glicemico, gusto cacao e nocciola.",
    price: 2.9,
    shape: "bar" as const,
    color: "#5eebd4",
  },
  {
    id: "oat-elite",
    name: "ELITE Oat Flour",
    category: "Farina d'avena",
    description: "Farina d'avena integrale macinata a pietra, fibra e carboidrati a lento rilascio.",
    price: 8.5,
    shape: "pouch" as const,
    color: "#123338",
  },
];

export const shopCatalog = [
  ...featuredProducts,
  {
    id: "creatina-elite",
    name: "ELITE Creatina Monoidrato",
    category: "Integratori",
    description: "Creatina monoidrata micronizzata, 100% pura, per forza e performance.",
    price: 19.9,
    shape: "tub" as const,
    color: "#0a1f22",
  },
  {
    id: "bcaa-elite",
    name: "ELITE BCAA 2:1:1",
    category: "Integratori",
    description: "Aminoacidi ramificati in rapporto 2:1:1 per il recupero durante l'allenamento.",
    price: 21.9,
    shape: "tub" as const,
    color: "#17b8a6",
  },
  {
    id: "rice-cakes-elite",
    name: "ELITE Gallette di Riso Proteiche",
    category: "Snack",
    description: "Gallette di riso arricchite con proteine, ideali come spuntino pre-workout.",
    price: 4.5,
    shape: "bar" as const,
    color: "#5eebd4",
  },
];

export const nutritionist = {
  name: "Dott.ssa Sara Nicodemo A.",
  role: "Biologa Nutrizionista",
  photo: "/images/team/sara.png",
  bio: "La Dott.ssa Sara Nicodemo, Biologa nutrizionista con anni di esperienza nel settore, è specializzata nella creazione di piani nutrizionali personalizzati basati su evidenze scientifiche. Grazie alla sua profonda conoscenza della nutrizione e del metabolismo umano, Sara ha aiutato numerosi pazienti a migliorare il proprio stato di salute e benessere. Il suo approccio, attento e professionale, è orientato al raggiungimento di obiettivi concreti, sia per chi cerca il miglioramento della performance sportiva che per chi desidera ottimizzare il proprio stile di vita.",
};

export const coach = {
  name: "Mattia Battista",
  role: "Coach — Matistafit",
  photo: "/images/team/mattia.jpg",
  bio: "Esperto di nutrizione e benessere, Mattia affianca i percorsi ELITE lato allenamento nelle palestre partner, con un approccio scientifico e motivazionale.",
  bioFull:
    "Mattia Battista, conosciuto come Matistafit, è un esperto di nutrizione e benessere con anni di esperienza nel settore. La sua passione per il fitness e la nutrizione lo ha portato a creare programmi innovativi e personalizzati, che hanno aiutato numerosi clienti a raggiungere i propri obiettivi. Con una profonda conoscenza delle esigenze degli atleti, Mattia offre un approccio scientifico e motivazionale, sempre orientato al miglioramento della performance e del benessere complessivo.",
};

export const nav = [
  { label: "Metodo", id: "metodo" },
  { label: "Percorsi", id: "percorsi" },
  { label: "Palestre", id: "palestre" },
  { label: "Risultati", id: "risultati" },
  { label: "Chi siamo", id: "chi-siamo" },
  { label: "Shop", id: "shop" },
  { label: "Contatti", id: "contatti" },
];
