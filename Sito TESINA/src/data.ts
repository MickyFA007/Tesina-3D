/* 
===========================================================================
COME CAMBIARE LE IMMAGINI (ISTRUZIONI PER L'UTENTE)

Hai diverse opzioni per modificare le immagini che appaiono in ogni materia:

OPZIONE A) Usare immagini esterne da internet
1. Trovata l'immagine su internet (Google Immagini, Unsplash ecc.), fai click 
   destro su di essa e seleziona "Copia l'indirizzo dell'immagine".
2. Incolla quel link dentro le virgolette di 'url' qui in basso.
   (Assicurati che finisca con .jpg, .png o simili, e non rompere le virgolette "")

OPZIONE B) Caricare immagini dal tuo computer 
1. Apri la barra laterale di sinistra (File Explorer).
2. Trascina le tue immagini dal computer dentro la cartella 'public'.
3. Se hai caricato un file chiamato "mia-foto.jpg", scrivi semplicemente:
   url: "/mia-foto.jpg"
   (con la barra '/' davanti!)

Guarda l'esempio qui sotto nella materia Italiano:
===========================================================================
*/

export interface ThesisSection {
  id: string;
  subject: string;
  title: string;
  description: string;
  details: string[];
  images: { url: string; alt: string; label: string }[];
}

export const thesisSections: ThesisSection[] = [
  {
    id: "01",
    subject: "Italiano",
    title: "Italo Svevo: La coscienza di Zeno e la profezia della bomba",
    description: "La conclusione del capolavoro di Svevo presenta una visione apocalittica dell'umanità. Attraverso un «ordigno esplosivo incomparabile», la terra sarà riportata alla sua forma di nebulosa originaria.",
    details: [
      "Inettitudine dell'uomo moderno di fronte alla potenza tecnologica.",
      "La malattia come condizione intrinseca della società contemporanea.",
      "L'anticipazione inquietante dell'era atomica."
    ],
    images: [
      { 
        url: "https://www.viridea.it/consigli/il-gatto-norvegese-delle-foreste/", 
        alt: "Orologio astratto", 
        label: "Fig 1.1 - Il tempo di Zeno" 
      },
      { 
        url: "https://images.unsplash.com/photo-1580136608260-4eb11f4b24fe?auto=format&fit=crop&q=80&w=800", 
        alt: "Nebulosa cosmica", 
        label: "Fig 1.2 - Ritorno alla nebulosa" 
      }
    ]
  },
  {
    id: "02",
    subject: "Storia",
    title: "Il Progetto Manhattan",
    description: "Il programma di ricerca in ambito militare che ha segnato un punto di non ritorno nella storia dell'umanità, convergendo scienza ed etica in un conflitto lacerante.",
    details: [
      "La corsa agli armamenti e il ruolo della comunità scientifica.",
      "Oppenheimer, Fermi e la responsabilità dello scienziato.",
      "L'impatto geopolitico post-Hiroshima."
    ],
    images: [
      { 
        url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800", 
        alt: "Terra vista dallo spazio", 
        label: "Fig 2.1 - Geopolitica Globale" 
      },
      { 
        url: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800", 
        alt: "Laboratorio scientifico", 
        label: "Fig 2.2 - Ricerca e Distruzione" 
      }
    ]
  },
  {
    id: "03",
    subject: "Geografia",
    title: "Il Digital Divide",
    description: "L'esplosione tecnologica non è uniforme: il divario digitale ridisegna i confini globali, creando nuove forme di disuguaglianza tra chi ha accesso alla rete e chi ne è escluso.",
    details: [
      "Accessibilità infrastrutturale nei paesi in via di sviluppo.",
      "Alfabetizzazione digitale e nuove povertà.",
      "Il ruolo delle multinazionali tecnologiche."
    ],
    images: [
      { 
        url: "https://images.unsplash.com/photo-1584433144859-1fc3ab64a957?auto=format&fit=crop&q=80&w=800", 
        alt: "Rete neurale globale", 
        label: "Fig 3.1 - Connessioni Globali" 
      },
      { 
        url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800", 
        alt: "Circuiti hardware", 
        label: "Fig 3.2 - Infrastrutture" 
      }
    ]
  },
  {
    id: "04",
    subject: "Educazione Civica",
    title: "Collegamento trasversale: Agenda 2030",
    description: "Tra sfide ecologiche e tecnologiche, l'Agenda 2030 rappresenta il progetto globale per garantire uno sviluppo sostenibile, affrontando disuguaglianze e cambiamenti climatici.",
    details: [
      "Obiettivo 9: Imprese, innovazione e infrastrutture.",
      "Sviluppo tecnologico sostenibile e green tech.",
      "Riduzione del Digital Divide a livello sistemico."
    ],
    images: [
      { 
        url: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&q=80&w=800", 
        alt: "Riflessione sostenibile", 
        label: "Fig 4.1 - Sostenibilità" 
      },
      { 
        url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800", 
        alt: "Pianificazione globale", 
        label: "Fig 4.2 - Gli Obiettivi" 
      }
    ]
  },
  {
    id: "05",
    subject: "Religione",
    title: "Connessione senza relazione",
    description: "Nell'era dell'iper-connettività, la solitudine esistenziale dell'individuo si accentua. Un'analisi teologica e filosofica sulla perdita del contatto umano autentico.",
    details: [
      "La differenza tra 'essere connessi' ed 'essere in relazione'.",
      "Il paradosso della rete come illusione sociale.",
      "La ricerca di spiritualità nel vuoto digitale."
    ],
    images: [
      { 
        url: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&q=80&w=800", 
        alt: "Persone isolate sugli schermi", 
        label: "Fig 5.1 - Solitudine Digitale" 
      },
      { 
        url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800", 
        alt: "Solitudine tra la folla", 
        label: "Fig 5.2 - Moltitudine vuota" 
      }
    ]
  },
  {
    id: "06",
    subject: "Scienze",
    title: "Astronomia: Hubble, James Webb ed esopianeti",
    description: "I nuovi occhi dell'umanità verso l'infinito. I telescopi spaziali non solo rivoluzionano la nostra concezione dell'universo, ma pongono la grande domanda sulla vita aliena.",
    details: [
      "Differenze tecnologiche tra Hubble e James Webb.",
      "La ricerca e la classificazione degli esopianeti.",
      "L'impatto filosofico della pluralità dei mondi."
    ],
    images: [
      { 
        url: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?auto=format&fit=crop&q=80&w=800", 
        alt: "Telescopio e cosmo", 
        label: "Fig 6.1 - Lo Sguardo Lontano" 
      },
      { 
        url: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=800", 
        alt: "Spazio profondo", 
        label: "Fig 6.2 - L'Infinito" 
      }
    ]
  },
  {
    id: "07",
    subject: "Tecnologia",
    title: "Reti Internet, 5G e guerra tecnologica",
    description: "L'infrastruttura di rete è diventata il nuovo campo di battaglia della supremazia globale. Il controllo sul 5G non è solo una questione di velocità, ma di sicurezza nazionale.",
    details: [
      "Architettura del 5G e latenza zero.",
      "Cybersecurity e vulnerabilità sistemiche.",
      "La guerra fredda tecnologica tra superpotenze."
    ],
    images: [
      { 
        url: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800", 
        alt: "Infrastrutture di rete 5G", 
        label: "Fig 7.1 - Le nuove reti" 
      },
      { 
        url: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=800", 
        alt: "Guerra cibernetica", 
        label: "Fig 7.2 - Cyberspazio" 
      }
    ]
  },
  {
    id: "08",
    subject: "Inglese",
    title: "Silicon Valley, Steve Jobs e Alan Turing",
    description: "I pionieri della rivoluzione informatica. Da Turing, padre dell'intelligenza artificiale e del calcolo, alla visione commerciale e di design di Steve Jobs e della Silicon Valley.",
    details: [
      "Turing e le basi concettuali del computing.",
      "L'ascesa della Silicon Valley culturale.",
      "Steve Jobs e la personalizzazione tecnologica."
    ],
    images: [
      { 
        url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800", 
        alt: "Hardware Vintage", 
        label: "Fig 8.1 - Le origini del coding" 
      },
      { 
        url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800", 
        alt: "Silicon Valley concept", 
        label: "Fig 8.2 - L'impero tecnologico" 
      }
    ]
  },
  {
    id: "09",
    subject: "Francese",
    title: "Marie Curie – ponteverso il Futurismo",
    description: "Pioniera della radioattività, Marie Curie incarna la fusione tra la dedizione alla scienza e l'energia dinamica del radium, un'energia che affascinò profondamente le avanguardie.",
    details: [
      "La scoperta del radio e del polonio.",
      "L'impatto scientifico a Parigi e in Europa.",
      "L'energia della materia evocata dai Futuristi."
    ],
    images: [
      { 
        url: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800", 
        alt: "Ampolle chimiche luminose", 
        label: "Fig 9.1 - La Radioattività" 
      },
      { 
        url: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800", 
        alt: "Radiazioni", 
        label: "Fig 9.2 - L'energia invisibile" 
      }
    ]
  },
  {
    id: "10",
    subject: "Arte",
    title: "Il Futurismo – ponte tra D'Annunzio e Marinetti",
    description: "L'estetica della velocità, del progresso e della macchina. Un'analisi del Manifesto e delle opere che hanno cercato di catturare il dinamismo del mondo moderno.",
    details: [
      "Il mito della macchina e della velocità.",
      "F.T. Marinetti e la provocazione letteraria.",
      "Il legame ideologico con il superomismo dannunziano."
    ],
    images: [
      { 
        url: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800", 
        alt: "Dinamismo Astratto", 
        label: "Fig 10.1 - Dinamismo" 
      },
      { 
        url: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800", 
        alt: "Linee di forza e velocità", 
        label: "Fig 10.2 - Velocità" 
      }
    ]
  },
  {
    id: "11",
    subject: "Musica",
    title: "La fisica del suono e la rivoluzione digitale",
    description: "Come la tecnologia ha trasformato non solo la fruizione, ma la natura stessa della musica. Dalla propagazione ondulatoria del suono alla codifica MIDI e sintesi digitale.",
    details: [
      "Onde sonore, frequenza e risonanza.",
      "Campionamento e bit-depth nella rivoluzione digitale.",
      "Nascita della musica elettronica."
    ],
    images: [
      { 
        url: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=800", 
        alt: "Visualizzazione Onde Sonore", 
        label: "Fig 11.1 - Onde Meccaniche" 
      },
      { 
        url: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=800", 
        alt: "Sintetizzatore digitale", 
        label: "Fig 11.2 - Onde Digitali" 
      }
    ]
  },
  {
    id: "12",
    subject: "Educazione Fisica",
    title: "Materiali tecnologici, record olimpici e fair play",
    description: "Il doping tecnologico: come i nuovi materiali (polimeri, carbonio) migliorano le prestazioni degli atleti sfidando i limiti biologici e i dilemmi etici dello sport.",
    details: [
      "Evoluzione biomeccanica nelle scarpe da corsa.",
      "I record abbattuti dalla tecnologia.",
      "Etica sportiva e il concetto di doping tecnologico."
    ],
    images: [
      { 
        url: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800", 
        alt: "Pista d'atletica in tartan", 
        label: "Fig 12.1 - La materia in pista" 
      },
      { 
        url: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800", 
        alt: "Analisi dati sportive", 
        label: "Fig 12.2 - Metriche di performance" 
      }
    ]
  }
];

