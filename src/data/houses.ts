export type HouseStatus = "dostępny" | "rezerwacja" | "sprzedany";

export type Room = { name: string; area: number };

export type FloorPlan = {
  /** Nazwa kondygnacji, np. "Parter", "Poddasze". */
  floor: string;
  /** Łączna powierzchnia kondygnacji w m². */
  area: number;
  rooms: Room[];
};

export type House = {
  id: string;
  /** Techniczna oznaczenie z planu osiedla, np. "Dom 1A". */
  name: string;
  /** Nazwa marketingowa nawiązująca do drzew polskich lasów (np. "Buk"). */
  tree: string;
  /** Zdjęcie domu (ścieżka w /public). Brak = używamy ilustracji SVG. */
  photo?: string;
  /** Nazwa modelu architektonicznego, np. "CHATA (prawa)". Opcjonalne. */
  model?: string;
  area: number;
  plot: number;
  rooms: number;
  floors: number;
  status: HouseStatus;
  price?: string;
  shortDescription: string;
  features: string[];
  /** Płaski układ pomieszczeń — używany, gdy nie definiujemy floor_plans. */
  rooms_detail: Room[];
  /** Rozbicie pomieszczeń na kondygnacje (parter, piętro, poddasze). */
  floor_plans?: FloorPlan[];
  /** Rzuty w PDF (np. parter / piętro) do podglądu na podstronie domu. */
  plans?: { label: string; file: string }[];
};

// Powierzchnia działki osiedlowej objętej współwłasnością. Każdy dom
// sprzedawany jest z udziałem we współwłasności tego terenu (do podziału
// między właścicieli), a nie z osobną, wydzieloną działką.
export const ESTATE_PLOT_AREA = 800;

// Rzuty PDF wspólne dla domów w układzie STANDARD (1A, 1B, 3B, 4B, 5B).
const STANDARD_PLANS = [
  { label: "Rzut parteru", file: "/standard-rzut-parteru.pdf" },
  { label: "Rzut piętra", file: "/standard-rzut-pietra.pdf" },
];

// Rzuty PDF wspólne dla domów CHATA.R (lewa): 3A, 4A, 5A.
const CHATAR_PLANS = [
  { label: "Rzut parteru", file: "/chatar-rzut-parteru.pdf" },
  { label: "Rzut piętra", file: "/chatar-rzut-pietra.pdf" },
];

// Domy posortowane wg numeracji na planie osiedla: 1A, 1B, 2A, 2B, ... 5B.
// ID = nazwa domu zapisana małymi literami (np. "1a"), używane też w URL-u
// `/domy/<id>` oraz do mapowania kształtu na planie (src/data/siteMap.ts).
export const HOUSES: House[] = [
  {
    id: "1a",
    name: "Dom 1A",
    tree: "Buk",
    photo: "/1a.jpg",
    model: "STANDARD",
    plans: STANDARD_PLANS,
    area: 115.25,
    plot: 690,
    rooms: 5,
    floors: 2,
    status: "rezerwacja",
    price: "600 000 PLN",
    shortDescription:
      "Nowoczesny, funkcjonalny dom jednorodzinny na planie prostokąta z klasycznym dachem dwuspadowym. Pięć pokoi (w tym gabinet na parterze), dwie łazienki i zadaszony taras 31,50 m².",
    features: [
      "Otwarta strefa dzienna: kuchnia, jadalnia i salon (27,60 m²)",
      "Gabinet / pokój biurowy na parterze (11,10 m²)",
      "Trzy sypialnie i garderoba na poddaszu",
      "Dwie łazienki — na parterze i na poddaszu",
      "Zadaszony taras i podcień (31,50 m²)",
      "Dach pokryty matową blachą modułową imitującą gont w kolorze ceglastym",
    ],
    rooms_detail: [
      { name: "Kuchnia / Jadalnia / Salon", area: 27.6 },
      { name: "Pokój / Biuro", area: 11.1 },
      { name: "Korytarz / Komunikacja", area: 11.55 },
      { name: "Łazienka", area: 5.1 },
      { name: "Pomieszczenie techniczne", area: 5.15 },
      { name: "Hol / Wiatrołap", area: 3.45 },
      { name: "Pokój nr 1", area: 17.75 },
      { name: "Pokój nr 2", area: 13.1 },
      { name: "Pokój nr 3", area: 9.0 },
      { name: "Łazienka na poddaszu", area: 8.35 },
      { name: "Garderoba", area: 6.2 },
      { name: "Schody i korytarz", area: 9.6 },
    ],
    floor_plans: [
      {
        floor: "Parter",
        area: 63.95,
        rooms: [
          { name: "Kuchnia / Jadalnia / Salon", area: 27.6 },
          { name: "Pokój / Biuro", area: 11.1 },
          { name: "Korytarz / Komunikacja", area: 11.55 },
          { name: "Łazienka", area: 5.1 },
          { name: "Pomieszczenie techniczne", area: 5.15 },
          { name: "Hol / Wiatrołap", area: 3.45 },
        ],
      },
      {
        floor: "Poddasze",
        area: 51.3,
        rooms: [
          { name: "Pokój nr 1", area: 17.75 },
          { name: "Pokój nr 2", area: 13.1 },
          { name: "Pokój nr 3", area: 9.0 },
          { name: "Łazienka na poddaszu", area: 8.35 },
          { name: "Garderoba", area: 6.2 },
          { name: "Schody i korytarz", area: 9.6 },
        ],
      },
    ],
  },
  {
    id: "1b",
    name: "Dom 1B",
    tree: "Sosna",
    photo: "/1b.jpg",
    model: "STANDARD",
    plans: STANDARD_PLANS,
    area: 115.25,
    plot: 710,
    rooms: 5,
    floors: 2,
    status: "dostępny",
    price: "600 000 PLN",
    shortDescription:
      "Nowoczesny, funkcjonalny dom jednorodzinny na planie prostokąta z klasycznym dachem dwuspadowym. Pięć pokoi (w tym gabinet na parterze), dwie łazienki i zadaszony taras 31,50 m².",
    features: [
      "Otwarta strefa dzienna: kuchnia, jadalnia i salon (27,60 m²)",
      "Gabinet / pokój biurowy na parterze (11,10 m²)",
      "Trzy sypialnie i garderoba na poddaszu",
      "Dwie łazienki — na parterze i na poddaszu",
      "Zadaszony taras i podcień (31,50 m²)",
      "Dach pokryty matową blachą modułową imitującą gont w kolorze ceglastym",
    ],
    rooms_detail: [
      { name: "Kuchnia / Jadalnia / Salon", area: 27.6 },
      { name: "Pokój / Biuro", area: 11.1 },
      { name: "Korytarz / Komunikacja", area: 11.55 },
      { name: "Łazienka", area: 5.1 },
      { name: "Pomieszczenie techniczne", area: 5.15 },
      { name: "Hol / Wiatrołap", area: 3.45 },
      { name: "Pokój nr 1", area: 17.75 },
      { name: "Pokój nr 2", area: 13.1 },
      { name: "Pokój nr 3", area: 9.0 },
      { name: "Łazienka na poddaszu", area: 8.35 },
      { name: "Garderoba", area: 6.2 },
      { name: "Schody i korytarz", area: 9.6 },
    ],
    floor_plans: [
      {
        floor: "Parter",
        area: 63.95,
        rooms: [
          { name: "Kuchnia / Jadalnia / Salon", area: 27.6 },
          { name: "Pokój / Biuro", area: 11.1 },
          { name: "Korytarz / Komunikacja", area: 11.55 },
          { name: "Łazienka", area: 5.1 },
          { name: "Pomieszczenie techniczne", area: 5.15 },
          { name: "Hol / Wiatrołap", area: 3.45 },
        ],
      },
      {
        floor: "Poddasze",
        area: 51.3,
        rooms: [
          { name: "Pokój nr 1", area: 17.75 },
          { name: "Pokój nr 2", area: 13.1 },
          { name: "Pokój nr 3", area: 9.0 },
          { name: "Łazienka na poddaszu", area: 8.35 },
          { name: "Garderoba", area: 6.2 },
          { name: "Schody i korytarz", area: 9.6 },
        ],
      },
    ],
  },
  {
    id: "2a",
    name: "Dom 2A",
    tree: "Dąb",
    photo: "/2a.jpg",
    model: "CHATA (lewa)",
    plans: [
      { label: "Rzut parteru", file: "/2a-rzut-parteru.pdf" },
      { label: "Rzut piętra", file: "/2a-rzut-pietra.pdf" },
    ],
    area: 128.85,
    plot: 520,
    rooms: 5,
    floors: 2,
    status: "dostępny",
    price: "600 000 PLN",
    shortDescription:
      "Przestronna chata z największym tarasem w osiedlu (37,20 m²) i trzema wyjątkowo dużymi sypialniami na poddaszu. Ponad 36 m² otwartej strefy dziennej z kuchnią, jadalnią i salonem.",
    features: [
      "Otwarta strefa dzienna: kuchnia, jadalnia i salon (36,90 m²)",
      "Gabinet / pokój biurowy na parterze (10,95 m²)",
      "Trzy bardzo duże sypialnie i garderoba na poddaszu",
      "Dwie łazienki — na parterze i na poddaszu",
      "Największy w osiedlu zadaszony taras i podcień (37,20 m²)",
      "Dach pokryty blachą modułową imitującą gont w kolorze ceglastym",
    ],
    rooms_detail: [
      { name: "Kuchnia / Jadalnia / Salon", area: 36.9 },
      { name: "Pokój / Biuro", area: 10.95 },
      { name: "Korytarz / Komunikacja", area: 10.15 },
      { name: "Łazienka", area: 5.1 },
      { name: "Pomieszczenie techniczne", area: 5.05 },
      { name: "Hol / Wiatrołap", area: 3.49 },
      { name: "Pokój nr 1", area: 18.2 },
      { name: "Pokój nr 2", area: 17.5 },
      { name: "Pokój nr 3", area: 17.75 },
      { name: "Główna łazienka", area: 8.35 },
      { name: "Garderoba", area: 6.2 },
      { name: "Schody i korytarz", area: 8.7 },
    ],
    floor_plans: [
      {
        floor: "Parter",
        area: 71.65,
        rooms: [
          { name: "Kuchnia / Jadalnia / Salon", area: 36.9 },
          { name: "Pokój / Biuro", area: 10.95 },
          { name: "Korytarz / Komunikacja", area: 10.15 },
          { name: "Łazienka", area: 5.1 },
          { name: "Pomieszczenie techniczne", area: 5.05 },
          { name: "Hol / Wiatrołap", area: 3.49 },
        ],
      },
      {
        floor: "Poddasze",
        area: 57.2,
        rooms: [
          { name: "Pokój nr 1", area: 18.2 },
          { name: "Pokój nr 2", area: 17.5 },
          { name: "Pokój nr 3", area: 17.75 },
          { name: "Główna łazienka", area: 8.35 },
          { name: "Garderoba", area: 6.2 },
          { name: "Schody i korytarz", area: 8.7 },
        ],
      },
    ],
  },
  {
    id: "2b",
    name: "Dom 2B",
    tree: "Brzoza",
    photo: "/2b.jpg",
    model: "CHATA (prawa)",
    plans: [
      { label: "Rzut parteru", file: "/2b-rzut-parteru.pdf" },
      { label: "Rzut piętra", file: "/2b-rzut-pietra.pdf" },
    ],
    area: 116.4,
    plot: 480,
    rooms: 5,
    floors: 2,
    status: "sprzedany",
    price: "600 000 PLN",
    shortDescription:
      "Nowoczesny, funkcjonalny dom jednorodzinny na planie prostokąta z klasycznym dachem dwuspadowym. Łączy przestronną strefę rodzinną z prywatną częścią wypoczynkową na poddaszu.",
    features: [
      "Otwarta strefa dzienna: kuchnia, jadalnia i salon (27,60 m²)",
      "Gabinet / pokój do pracy na parterze (12,10 m²)",
      "Trzy sypialnie na poddaszu z garderobą",
      "Dwie łazienki — na parterze i na poddaszu",
      "Zadaszony taras i podcień o powierzchni 34,05 m²",
      "Dach pokryty blachą imitującą gont w kolorze ceglastym",
    ],
    rooms_detail: [
      { name: "Kuchnia / Jadalnia / Salon", area: 27.6 },
      { name: "Pokój / Biuro", area: 12.1 },
      { name: "Korytarz / Komunikacja", area: 11.52 },
      { name: "Łazienka", area: 5.1 },
      { name: "Pomieszczenie techniczne", area: 5.05 },
      { name: "Hol / Wiatrołap", area: 3.49 },
      { name: "Pokój nr 1", area: 17.75 },
      { name: "Pokój nr 2", area: 13.6 },
      { name: "Pokój nr 3", area: 12.9 },
      { name: "Główna łazienka", area: 8.35 },
      { name: "Garderoba", area: 6.2 },
      { name: "Schody i korytarz", area: 9.8 },
    ],
    floor_plans: [
      {
        floor: "Parter",
        area: 64.9,
        rooms: [
          { name: "Kuchnia / Jadalnia / Salon", area: 27.6 },
          { name: "Pokój / Biuro", area: 12.1 },
          { name: "Korytarz / Komunikacja", area: 11.52 },
          { name: "Łazienka", area: 5.1 },
          { name: "Pomieszczenie techniczne", area: 5.05 },
          { name: "Hol / Wiatrołap", area: 3.49 },
        ],
      },
      {
        floor: "Poddasze",
        area: 51.5,
        rooms: [
          { name: "Pokój nr 1", area: 17.75 },
          { name: "Pokój nr 2", area: 13.6 },
          { name: "Pokój nr 3", area: 12.9 },
          { name: "Główna łazienka", area: 8.35 },
          { name: "Garderoba", area: 6.2 },
          { name: "Schody i korytarz", area: 9.8 },
        ],
      },
    ],
  },
  {
    id: "3a",
    name: "Dom 3A",
    tree: "Jodła",
    photo: "/3a.jpg",
    model: "CHATA.R (lewa)",
    plans: CHATAR_PLANS,
    area: 131.05,
    plot: 480,
    rooms: 5,
    floors: 2,
    status: "dostępny",
    price: "600 000 PLN",
    shortDescription:
      "Wyjątkowo przestronna wersja chaty z powiększoną strefą dzienną i trzema dużymi sypialniami na poddaszu. Zadaszony taras 35,05 m² i tradycyjny dach z blachy imitującej gont.",
    features: [
      "Powiększona strefa dzienna: kuchnia, jadalnia i salon (37,40 m²)",
      "Gabinet / pokój biurowy na parterze (11,10 m²)",
      "Trzy duże sypialnie i garderoba na poddaszu",
      "Dwie łazienki — na parterze i na poddaszu",
      "Zadaszony taras i podcień (35,05 m²)",
      "Dach pokryty blachą modułową imitującą gont w kolorze ceglastym",
    ],
    rooms_detail: [
      { name: "Kuchnia / Jadalnia / Salon", area: 37.4 },
      { name: "Pokój / Biuro", area: 11.1 },
      { name: "Korytarz / Komunikacja", area: 11.55 },
      { name: "Łazienka", area: 5.1 },
      { name: "Pomieszczenie techniczne", area: 5.15 },
      { name: "Hol / Wiatrołap", area: 3.45 },
      { name: "Pokój nr 1", area: 17.8 },
      { name: "Pokój nr 2", area: 17.35 },
      { name: "Pokój nr 3", area: 11.9 },
      { name: "Główna łazienka", area: 8.35 },
      { name: "Garderoba", area: 6.2 },
      { name: "Schody i korytarz", area: 10.8 },
    ],
    floor_plans: [
      {
        floor: "Parter",
        area: 71.65,
        rooms: [
          { name: "Kuchnia / Jadalnia / Salon", area: 37.4 },
          { name: "Pokój / Biuro", area: 11.1 },
          { name: "Korytarz / Komunikacja", area: 11.55 },
          { name: "Łazienka", area: 5.1 },
          { name: "Pomieszczenie techniczne", area: 5.15 },
          { name: "Hol / Wiatrołap", area: 3.45 },
        ],
      },
      {
        floor: "Poddasze",
        area: 57.4,
        rooms: [
          { name: "Pokój nr 1", area: 17.8 },
          { name: "Pokój nr 2", area: 17.35 },
          { name: "Pokój nr 3", area: 11.9 },
          { name: "Główna łazienka", area: 8.35 },
          { name: "Garderoba", area: 6.2 },
          { name: "Schody i korytarz", area: 10.8 },
        ],
      },
    ],
  },
  {
    id: "3b",
    name: "Dom 3B",
    tree: "Świerk",
    photo: "/3b.jpg",
    model: "STANDARD",
    plans: STANDARD_PLANS,
    area: 115.25,
    plot: 710,
    rooms: 5,
    floors: 2,
    status: "dostępny",
    price: "600 000 PLN",
    shortDescription:
      "Nowoczesny, funkcjonalny dom jednorodzinny na planie prostokąta z klasycznym dachem dwuspadowym. Pięć pokoi (w tym gabinet na parterze), dwie łazienki i zadaszony taras 31,50 m².",
    features: [
      "Otwarta strefa dzienna: kuchnia, jadalnia i salon (27,60 m²)",
      "Gabinet / pokój biurowy na parterze (11,10 m²)",
      "Trzy sypialnie i garderoba na poddaszu",
      "Dwie łazienki — na parterze i na poddaszu",
      "Zadaszony taras i podcień (31,50 m²)",
      "Dach pokryty matową blachą modułową imitującą gont w kolorze ceglastym",
    ],
    rooms_detail: [
      { name: "Kuchnia / Jadalnia / Salon", area: 27.6 },
      { name: "Pokój / Biuro", area: 11.1 },
      { name: "Korytarz / Komunikacja", area: 11.55 },
      { name: "Łazienka", area: 5.1 },
      { name: "Pomieszczenie techniczne", area: 5.15 },
      { name: "Hol / Wiatrołap", area: 3.45 },
      { name: "Pokój nr 1", area: 17.75 },
      { name: "Pokój nr 2", area: 13.1 },
      { name: "Pokój nr 3", area: 9.0 },
      { name: "Łazienka na poddaszu", area: 8.35 },
      { name: "Garderoba", area: 6.2 },
      { name: "Schody i korytarz", area: 9.6 },
    ],
    floor_plans: [
      {
        floor: "Parter",
        area: 63.95,
        rooms: [
          { name: "Kuchnia / Jadalnia / Salon", area: 27.6 },
          { name: "Pokój / Biuro", area: 11.1 },
          { name: "Korytarz / Komunikacja", area: 11.55 },
          { name: "Łazienka", area: 5.1 },
          { name: "Pomieszczenie techniczne", area: 5.15 },
          { name: "Hol / Wiatrołap", area: 3.45 },
        ],
      },
      {
        floor: "Poddasze",
        area: 51.3,
        rooms: [
          { name: "Pokój nr 1", area: 17.75 },
          { name: "Pokój nr 2", area: 13.1 },
          { name: "Pokój nr 3", area: 9.0 },
          { name: "Łazienka na poddaszu", area: 8.35 },
          { name: "Garderoba", area: 6.2 },
          { name: "Schody i korytarz", area: 9.6 },
        ],
      },
    ],
  },
  {
    id: "4a",
    name: "Dom 4A",
    tree: "Modrzew",
    photo: "/4a.jpg",
    model: "CHATA.R (lewa)",
    plans: CHATAR_PLANS,
    area: 131.05,
    plot: 540,
    rooms: 5,
    floors: 2,
    status: "dostępny",
    price: "600 000 PLN",
    shortDescription:
      "Wyjątkowo przestronna wersja chaty z powiększoną strefą dzienną i trzema dużymi sypialniami na poddaszu. Zadaszony taras 35,05 m² i tradycyjny dach z blachy imitującej gont.",
    features: [
      "Powiększona strefa dzienna: kuchnia, jadalnia i salon (37,40 m²)",
      "Gabinet / pokój biurowy na parterze (11,10 m²)",
      "Trzy duże sypialnie i garderoba na poddaszu",
      "Dwie łazienki — na parterze i na poddaszu",
      "Zadaszony taras i podcień (35,05 m²)",
      "Dach pokryty blachą modułową imitującą gont w kolorze ceglastym",
    ],
    rooms_detail: [
      { name: "Kuchnia / Jadalnia / Salon", area: 37.4 },
      { name: "Pokój / Biuro", area: 11.1 },
      { name: "Korytarz / Komunikacja", area: 11.55 },
      { name: "Łazienka", area: 5.1 },
      { name: "Pomieszczenie techniczne", area: 5.15 },
      { name: "Hol / Wiatrołap", area: 3.45 },
      { name: "Pokój nr 1", area: 17.8 },
      { name: "Pokój nr 2", area: 17.35 },
      { name: "Pokój nr 3", area: 11.9 },
      { name: "Główna łazienka", area: 8.35 },
      { name: "Garderoba", area: 6.2 },
      { name: "Schody i korytarz", area: 10.8 },
    ],
    floor_plans: [
      {
        floor: "Parter",
        area: 71.65,
        rooms: [
          { name: "Kuchnia / Jadalnia / Salon", area: 37.4 },
          { name: "Pokój / Biuro", area: 11.1 },
          { name: "Korytarz / Komunikacja", area: 11.55 },
          { name: "Łazienka", area: 5.1 },
          { name: "Pomieszczenie techniczne", area: 5.15 },
          { name: "Hol / Wiatrołap", area: 3.45 },
        ],
      },
      {
        floor: "Poddasze",
        area: 57.4,
        rooms: [
          { name: "Pokój nr 1", area: 17.8 },
          { name: "Pokój nr 2", area: 17.35 },
          { name: "Pokój nr 3", area: 11.9 },
          { name: "Główna łazienka", area: 8.35 },
          { name: "Garderoba", area: 6.2 },
          { name: "Schody i korytarz", area: 10.8 },
        ],
      },
    ],
  },
  {
    id: "4b",
    name: "Dom 4B",
    tree: "Klon",
    photo: "/4b.jpg",
    model: "STANDARD",
    plans: STANDARD_PLANS,
    area: 115.25,
    plot: 620,
    rooms: 5,
    floors: 2,
    status: "dostępny",
    price: "600 000 PLN",
    shortDescription:
      "Nowoczesny, funkcjonalny dom jednorodzinny na planie prostokąta z klasycznym dachem dwuspadowym. Pięć pokoi (w tym gabinet na parterze), dwie łazienki i zadaszony taras 31,50 m².",
    features: [
      "Otwarta strefa dzienna: kuchnia, jadalnia i salon (27,60 m²)",
      "Gabinet / pokój biurowy na parterze (11,10 m²)",
      "Trzy sypialnie i garderoba na poddaszu",
      "Dwie łazienki — na parterze i na poddaszu",
      "Zadaszony taras i podcień (31,50 m²)",
      "Dach pokryty matową blachą modułową imitującą gont w kolorze ceglastym",
    ],
    rooms_detail: [
      { name: "Kuchnia / Jadalnia / Salon", area: 27.6 },
      { name: "Pokój / Biuro", area: 11.1 },
      { name: "Korytarz / Komunikacja", area: 11.55 },
      { name: "Łazienka", area: 5.1 },
      { name: "Pomieszczenie techniczne", area: 5.15 },
      { name: "Hol / Wiatrołap", area: 3.45 },
      { name: "Pokój nr 1", area: 17.75 },
      { name: "Pokój nr 2", area: 13.1 },
      { name: "Pokój nr 3", area: 9.0 },
      { name: "Łazienka na poddaszu", area: 8.35 },
      { name: "Garderoba", area: 6.2 },
      { name: "Schody i korytarz", area: 9.6 },
    ],
    floor_plans: [
      {
        floor: "Parter",
        area: 63.95,
        rooms: [
          { name: "Kuchnia / Jadalnia / Salon", area: 27.6 },
          { name: "Pokój / Biuro", area: 11.1 },
          { name: "Korytarz / Komunikacja", area: 11.55 },
          { name: "Łazienka", area: 5.1 },
          { name: "Pomieszczenie techniczne", area: 5.15 },
          { name: "Hol / Wiatrołap", area: 3.45 },
        ],
      },
      {
        floor: "Poddasze",
        area: 51.3,
        rooms: [
          { name: "Pokój nr 1", area: 17.75 },
          { name: "Pokój nr 2", area: 13.1 },
          { name: "Pokój nr 3", area: 9.0 },
          { name: "Łazienka na poddaszu", area: 8.35 },
          { name: "Garderoba", area: 6.2 },
          { name: "Schody i korytarz", area: 9.6 },
        ],
      },
    ],
  },
  {
    id: "5a",
    name: "Dom 5A",
    tree: "Lipa",
    photo: "/5a.jpg",
    model: "CHATA.R (lewa)",
    plans: CHATAR_PLANS,
    area: 131.05,
    plot: 585,
    rooms: 5,
    floors: 2,
    status: "dostępny",
    price: "600 000 PLN",
    shortDescription:
      "Wyjątkowo przestronna wersja chaty z powiększoną strefą dzienną i trzema dużymi sypialniami na poddaszu. Zadaszony taras 35,05 m² i tradycyjny dach z blachy imitującej gont.",
    features: [
      "Powiększona strefa dzienna: kuchnia, jadalnia i salon (37,40 m²)",
      "Gabinet / pokój biurowy na parterze (11,10 m²)",
      "Trzy duże sypialnie i garderoba na poddaszu",
      "Dwie łazienki — na parterze i na poddaszu",
      "Zadaszony taras i podcień (35,05 m²)",
      "Dach pokryty blachą modułową imitującą gont w kolorze ceglastym",
    ],
    rooms_detail: [
      { name: "Kuchnia / Jadalnia / Salon", area: 37.4 },
      { name: "Pokój / Biuro", area: 11.1 },
      { name: "Korytarz / Komunikacja", area: 11.55 },
      { name: "Łazienka", area: 5.1 },
      { name: "Pomieszczenie techniczne", area: 5.15 },
      { name: "Hol / Wiatrołap", area: 3.45 },
      { name: "Pokój nr 1", area: 17.8 },
      { name: "Pokój nr 2", area: 17.35 },
      { name: "Pokój nr 3", area: 11.9 },
      { name: "Główna łazienka", area: 8.35 },
      { name: "Garderoba", area: 6.2 },
      { name: "Schody i korytarz", area: 10.8 },
    ],
    floor_plans: [
      {
        floor: "Parter",
        area: 71.65,
        rooms: [
          { name: "Kuchnia / Jadalnia / Salon", area: 37.4 },
          { name: "Pokój / Biuro", area: 11.1 },
          { name: "Korytarz / Komunikacja", area: 11.55 },
          { name: "Łazienka", area: 5.1 },
          { name: "Pomieszczenie techniczne", area: 5.15 },
          { name: "Hol / Wiatrołap", area: 3.45 },
        ],
      },
      {
        floor: "Poddasze",
        area: 57.4,
        rooms: [
          { name: "Pokój nr 1", area: 17.8 },
          { name: "Pokój nr 2", area: 17.35 },
          { name: "Pokój nr 3", area: 11.9 },
          { name: "Główna łazienka", area: 8.35 },
          { name: "Garderoba", area: 6.2 },
          { name: "Schody i korytarz", area: 10.8 },
        ],
      },
    ],
  },
  {
    id: "5b",
    name: "Dom 5B",
    tree: "Jesion",
    photo: "/5b.jpg",
    model: "STANDARD",
    plans: STANDARD_PLANS,
    area: 115.25,
    plot: 520,
    rooms: 5,
    floors: 2,
    status: "rezerwacja",
    price: "600 000 PLN",
    shortDescription:
      "Nowoczesny, funkcjonalny dom jednorodzinny na planie prostokąta z klasycznym dachem dwuspadowym. Pięć pokoi (w tym gabinet na parterze), dwie łazienki i zadaszony taras 31,50 m².",
    features: [
      "Otwarta strefa dzienna: kuchnia, jadalnia i salon (27,60 m²)",
      "Gabinet / pokój biurowy na parterze (11,10 m²)",
      "Trzy sypialnie i garderoba na poddaszu",
      "Dwie łazienki — na parterze i na poddaszu",
      "Zadaszony taras i podcień (31,50 m²)",
      "Dach pokryty matową blachą modułową imitującą gont w kolorze ceglastym",
    ],
    rooms_detail: [
      { name: "Kuchnia / Jadalnia / Salon", area: 27.6 },
      { name: "Pokój / Biuro", area: 11.1 },
      { name: "Korytarz / Komunikacja", area: 11.55 },
      { name: "Łazienka", area: 5.1 },
      { name: "Pomieszczenie techniczne", area: 5.15 },
      { name: "Hol / Wiatrołap", area: 3.45 },
      { name: "Pokój nr 1", area: 17.75 },
      { name: "Pokój nr 2", area: 13.1 },
      { name: "Pokój nr 3", area: 9.0 },
      { name: "Łazienka na poddaszu", area: 8.35 },
      { name: "Garderoba", area: 6.2 },
      { name: "Schody i korytarz", area: 9.6 },
    ],
    floor_plans: [
      {
        floor: "Parter",
        area: 63.95,
        rooms: [
          { name: "Kuchnia / Jadalnia / Salon", area: 27.6 },
          { name: "Pokój / Biuro", area: 11.1 },
          { name: "Korytarz / Komunikacja", area: 11.55 },
          { name: "Łazienka", area: 5.1 },
          { name: "Pomieszczenie techniczne", area: 5.15 },
          { name: "Hol / Wiatrołap", area: 3.45 },
        ],
      },
      {
        floor: "Poddasze",
        area: 51.3,
        rooms: [
          { name: "Pokój nr 1", area: 17.75 },
          { name: "Pokój nr 2", area: 13.1 },
          { name: "Pokój nr 3", area: 9.0 },
          { name: "Łazienka na poddaszu", area: 8.35 },
          { name: "Garderoba", area: 6.2 },
          { name: "Schody i korytarz", area: 9.6 },
        ],
      },
    ],
  },
];

export const STATS = {
  houses: HOUSES.length,
  greenery: 70,
  roomsRange: "5",
};

export const STATUS_LABELS: Record<HouseStatus, string> = {
  "dostępny": "Dostępny",
  "rezerwacja": "Rezerwacja",
  "sprzedany": "Sprzedany",
};
