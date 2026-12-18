import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { prices, priceFaqs } from "@/lib/prices";
import { getService } from "@/lib/services";
import { site } from "@/lib/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";

export const metadata = pageMeta({
  title: "Cenovnik privatnog detektiva | Okvirne cene usluga",
  absoluteTitle: true,
  description:
    "Okvirne cene privatnog detektiva: provera neverstva od 150 €, poligraf od 150 €, praćenje 25–35 € po satu. Tačnu ponudu dobijate posle razgovora.",
  path: "/cenovnik",
});

const factors = [
  {
    title: "Složenost slučaja",
    text: "Jednostavna provera jedne činjenice košta manje od istrage sa više lica, lokacija ili izvora.",
  },
  {
    title: "Trajanje angažovanja",
    text: "Broj dana ili sati na terenu. Kod praćenja se obrazac ponašanja retko vidi iz prvog izlaska.",
  },
  {
    title: "Mesto rada",
    text: "Za Beograd nema putnih troškova. Za druge gradove putni trošak se iskazuje unapred u ponudi.",
  },
  {
    title: "Veličina tima",
    text: "U gradu i na prometnim mestima potrebno je više ljudi i vozila da lice ne primeti nadzor.",
  },
  {
    title: "Posebni zahtevi",
    text: "Hitnost, rad noću ili praznikom i izveštaj prilagođen sudskom postupku.",
  },
];

export default function CenovnikPage() {
  return (
    <>
      <JsonLd data={faqSchema(priceFaqs)} />

      <section className="bg-ink text-white ink-grid">
        <Container className="py-14 lg:py-20">
          <Breadcrumbs items={[{ name: "Cenovnik", path: "/cenovnik" }]} />
          <h1 className="mt-6 max-w-3xl text-4xl font-bold sm:text-5xl">
            Cenovnik privatnog detektiva
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/75">
            Ispod su okvirne cene naših najčešćih usluga, u evrima. Pošto svaki
            slučaj ima drugačiji obim, tačnu cenu dobijate posle kratkog
            poverljivog razgovora, a pre nego što bilo šta počne.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={`tel:${site.phoneHref}`} variant="gold" size="lg">
              <Icon name="phone" size={18} />
              Zatražite ponudu: {site.phoneDisplay}
            </Button>
            <Button href="/kontakt" variant="light" size="lg">
              Pošaljite upit
            </Button>
          </div>
        </Container>
      </section>

      <Section tone="white">
        <SectionHeading
          eyebrow="Okvirne cene"
          title="Koliko koštaju najčešće usluge"
          description="Cene su orijentacione i služe da znate sa čim računate. Ne predstavljaju konačnu ponudu."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {prices.map((p) => {
            const service = getService(p.slug);
            if (!service) return null;
            return (
              <article
                key={p.slug}
                className="flex flex-col rounded-2xl border border-line bg-white p-6 shadow-soft"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-lg font-bold">
                    <Link
                      href={`/usluge/${service.slug}`}
                      className="hover:text-gold"
                    >
                      {service.name}
                    </Link>
                  </h3>
                  <p className="shrink-0 text-right">
                    <span className="font-display text-xl font-bold text-gold">
                      {p.price}
                    </span>
                    {p.unit && (
                      <span className="block text-xs text-muted">{p.unit}</span>
                    )}
                  </p>
                </div>
                <p className="mt-2 text-sm text-muted">{p.summary}</p>
                <ul className="mt-4 space-y-2 text-sm text-ink-mute">
                  {p.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Icon
                        name="check"
                        size={16}
                        className="mt-0.5 shrink-0 text-gold"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/usluge/${service.slug}`}
                  className="mt-5 text-sm font-semibold text-gold underline underline-offset-4"
                >
                  Više o usluzi
                </Link>
              </article>
            );
          })}
        </div>
        <p className="mt-8 max-w-2xl text-sm text-muted">
          Za ostale usluge (potraga za osobama, povraćaj podataka, zaštita
          intelektualne svojine, kontra-nadzor i druge) cena se utvrđuje
          pojedinačno. Pogledajte{" "}
          <Link href="/usluge" className="text-gold underline underline-offset-4">
            sve usluge
          </Link>{" "}
          ili nas pozovite.
        </p>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Od čega zavisi"
          title="Šta menja cenu"
          description="Isti naziv usluge može da znači veoma različit posao. Ovo su stvari koje najviše utiču na ponudu."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {factors.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-line bg-white p-6 shadow-soft"
            >
              <h3 className="font-display text-base font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted">{f.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">
          Detaljnije o tome kako se cena formira pročitajte u tekstu{" "}
          <Link
            href="/blog/koliko-kosta-privatni-detektiv-u-srbiji"
            className="text-gold underline underline-offset-4"
          >
            koliko košta privatni detektiv u Srbiji
          </Link>
          , a postupak od prvog poziva do izveštaja opisan je na stranici{" "}
          <Link href="/kako-radimo" className="text-gold underline underline-offset-4">
            kako radimo
          </Link>
          .
        </p>
      </Section>

      <Section tone="white" containerSize="narrow">
        <SectionHeading eyebrow="Česta pitanja" title="Pitanja o ceni" />
        <div className="mt-8">
          <FaqAccordion items={priceFaqs} />
        </div>
      </Section>

      <CtaBand
        title="Želite tačnu ponudu za svoj slučaj?"
        text="Opišite situaciju u kratkom, poverljivom razgovoru. Prvi razgovor je bez obaveze i naplate."
      />
    </>
  );
}
