// Okvirne cene usluga (dostavio klijent). Koriste se na /cenovnik, na stranicama usluga i u blogu.
// Ako se sajt preda drugom korisniku, menjaju se samo vrednosti u ovom fajlu.

export interface PriceItem {
  /** slug usluge iz lib/services.ts */
  slug: string;
  /** Prikazana cena, npr. "od 150 €" */
  price: string;
  /** Kratak opis jedinice, ako postoji */
  unit?: string;
  /** Jedna rečenica: šta je u pitanju */
  summary: string;
  /** Šta cena najčešće obuhvata */
  includes: string[];
}

export const prices: PriceItem[] = [
  {
    slug: "porodicne-i-partnerske-istrage",
    price: "od 150 €",
    summary: "Diskretna provera okolnosti u vezi, braku ili porodici, sa dokumentovanim nalazom.",
    includes: [
      "tiho prikupljanje podataka",
      "provera konkretnih navoda i aktivnosti",
      "dokumentovanje činjenica",
      "izveštaj koji možete da pokažete advokatu",
    ],
  },
  {
    slug: "pracenje-i-opservacija",
    price: "25–35 €",
    unit: "po satu",
    summary: "Terensko praćenje lica uz foto i video zapis kretanja.",
    includes: [
      "praćenje i opservacija na terenu",
      "foto i video zapis kretanja",
      "hronologija i uočeni obrasci ponašanja",
      "pisani izveštaj",
    ],
  },
  {
    slug: "poligrafsko-testiranje",
    price: "od 150 €",
    summary: "Testiranje jednog lica, od pripreme pitanja do pisanog nalaza.",
    includes: [
      "razgovor pre testa i priprema pitanja",
      "testiranje na poligrafu",
      "tumačenje merenja",
      "pisani nalaz",
    ],
  },
  {
    slug: "detekcija-prisluskivaca-i-gps",
    price: "od 200 €",
    summary: "Pregled vozila ili prostorija na uređaje za nadzor.",
    includes: [
      "pregled vozila i prostorija",
      "traženje GPS lokatora",
      "traženje prislušnih uređaja i skrivenih kamera",
      "procena da li nadzor postoji",
    ],
  },
  {
    slug: "poslovne-istrage-i-provere",
    price: "od 250 €",
    summary: "Provera partnera, kupaca i zaposlenih pre ili tokom posla.",
    includes: [
      "provera partnera, kupaca i dobavljača",
      "provera konkretnih navoda i aktivnosti",
      "procena poslovnih rizika",
      "izveštaj na kome se može zasnovati odluka",
    ],
  },
  {
    slug: "usluge-za-advokatske-kancelarije",
    price: "od 300 €",
    summary: "Prikupljanje činjenica i podrška pravnom timu u konkretnom predmetu.",
    includes: [
      "prikupljanje činjenica za postupak",
      "analiza okolnosti i aktivnosti",
      "digitalna provera podataka",
      "podrška pravnom timu",
    ],
  },
  {
    slug: "bezbednosni-konsalting",
    price: "od 250 €",
    summary: "Procena bezbednosnih rizika za firmu ili porodicu.",
    includes: [
      "procena bezbednosnih rizika",
      "pregled postojećih procedura",
      "otkrivanje slabih tačaka",
      "preporuke za poboljšanje",
    ],
  },
  {
    slug: "digitalna-forenzika-i-osint",
    price: "od 200 €",
    summary: "Analiza digitalnih tragova i javno dostupnih izvora.",
    includes: [
      "analiza digitalnih tragova",
      "OSINT provera javno dostupnih izvora",
      "provera onlajn aktivnosti",
      "izveštaj o nalazima",
    ],
  },
];

export function getPrice(slug: string): PriceItem | undefined {
  return prices.find((p) => p.slug === slug);
}

export const priceFaqs = [
  {
    q: "Da li su ovo konačne cene?",
    a: "Nisu. Ovo su okvirne cene. Konačna cena se određuje posle poverljivog razgovora, kada znamo šta je cilj, koliko je slučaj složen i koliko dana angažovanja je realno potrebno.",
  },
  {
    q: "Zašto se praćenje računa po satu?",
    a: "Praćenje je jedini posao čije trajanje ne zavisi od nas, nego od kretanja lica koje se prati. Zato se obračunava po satu angažovanja, a pre početka dogovaramo okvirni broj sati i budžet.",
  },
  {
    q: "Da li postoje skriveni troškovi?",
    a: "Ne. Ponuda unapred navodi obim posla i cenu, a putni troškovi i eventualni dodaci su posebno iskazani. Za slučajeve u Beogradu nema naknade za putovanje.",
  },
  {
    q: "Da li prvi razgovor i procena koštaju?",
    a: "Ne. Prvi razgovor je bez obaveze i naplate. Naplaćuje se tek ugovoreni posao.",
  },
  {
    q: "Kako se plaća?",
    a: "Uobičajeno je da se avans uplati pri potpisivanju ugovora, a ostatak prema dogovoru. Sve je navedeno u ugovoru o poslovnoj saradnji.",
  },
];
