import Link from "next/link";
import type { Location } from "@/lib/locations";
import { posts } from "@/lib/posts";
import { locations, locationPath, neighborLocations } from "@/lib/locations";
import { getService } from "@/lib/services";
import { site } from "@/lib/site";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { locationServiceSchema, faqSchema } from "@/lib/schema";

function renderExtra(
  sections: NonNullable<Location["extraSections"]>,
  isHq?: boolean
) {
  return sections.map((sec, i) => (
    <Section
      key={sec.title}
      tone={i % 2 === 0 ? "white" : "paper"}
      containerSize="narrow"
    >
      <div className="rich">
        <h2>{sec.title}</h2>
        {sec.paragraphs.map((p, j) => (
          <p key={j}>{p}</p>
        ))}
        {sec.bullets && (
          <ul>
            {sec.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
      </div>
      {isHq && sec.title.startsWith("Cena") && (
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link
            href="/cenovnik"
            className="font-semibold text-gold underline underline-offset-4"
          >
            Cenovnik usluga
          </Link>
          <Link
            href="/blog/koliko-kosta-privatni-detektiv-u-srbiji"
            className="font-semibold text-gold underline underline-offset-4"
          >
            Koliko košta privatni detektiv u Srbiji
          </Link>
        </p>
      )}
    </Section>
  ));
}

export function LocationTemplate({ location }: { location: Location }) {
  const path = locationPath(location.slug);
  const highlight = location.highlightServices
    .map((s) => getService(s))
    .filter((s): s is NonNullable<ReturnType<typeof getService>> => Boolean(s));
  const neighbors = neighborLocations(location.slug);
  const others = locations.filter((l) => l.slug !== location.slug);

  const extras = location.extraSections ?? [];
  const beforeSections = extras.filter((e) => e.placement === "before-services");
  const afterSections = extras.filter((e) => e.placement !== "before-services");

  const metaDesc = `Privatni detektiv ${location.name}: diskretne istrage bračnih prevara i neverstva, praćenje i opservacija, poligraf i poslovne provere. Izlazak na teren ${location.inLoc} i okolini.`;

  return (
    <>
      <JsonLd
        data={locationServiceSchema({
          cityName: location.name,
          path,
          description: metaDesc,
        })}
      />
      <JsonLd data={faqSchema(location.faqs)} />

      {/* Hero */}
      <section className="bg-ink text-white ink-grid">
        <Container className="py-14 lg:py-20">
          <Breadcrumbs
            items={[
              { name: "Lokacije", path: "/lokacije" },
              { name: location.name, path },
            ]}
          />
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-bright">
            <Icon name="map" size={15} />
            {location.isHq ? "Sedište agencije" : `${location.region} · sedište Beograd`}
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold sm:text-5xl">
            Privatni detektiv {location.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/75">
            Detektivska agencija Marinković radi {location.inLoc} i okolini –
            diskretne istrage bračnih prevara, praćenje i opservacija lica,
            poligrafsko testiranje i poslovne provere, za fizička i pravna lica.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={`tel:${site.phoneHref}`} variant="gold" size="lg">
              <Icon name="phone" size={18} />
              {site.phoneDisplay}
            </Button>
            <Button href="/kontakt" variant="light" size="lg">
              Poverljiv upit
            </Button>
          </div>
        </Container>
      </section>

      {/* Uvod + info */}
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1fr_18rem] lg:items-start">
          <div className="rich max-w-2xl">
            <h2>Detektiv {location.inLoc} – kada i zašto se angažuje</h2>
            {location.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <aside className="rounded-2xl border border-line bg-paper p-6 shadow-soft">
            <h2 className="font-display text-base font-bold">Ukratko</h2>
            <dl className="mt-3 space-y-3 text-sm">
              <div>
                <dt className="text-muted">Područje rada</dt>
                <dd className="font-semibold text-ink">
                  {location.isHq
                    ? "Grad Beograd i okolina"
                    : `${location.name} i ${location.region}`}
                </dd>
              </div>
              <div>
                <dt className="text-muted">
                  {location.isHq ? "Sedište" : "Od Beograda"}
                </dt>
                <dd className="font-semibold text-ink">
                  {location.isHq
                    ? "Beograd · izlazak na teren istog dana"
                    : `~${location.distanceKm} km · izlazak na teren 24–48h`}
                </dd>
              </div>
              <div>
                <dt className="text-muted">Dokazi za sud</dt>
                <dd className="font-semibold text-ink">{location.courts}</dd>
              </div>
              <div>
                <dt className="text-muted">Dostupnost</dt>
                <dd className="font-semibold text-ink">{site.hours}</dd>
              </div>
            </dl>
            <Button
              href={`tel:${site.phoneHref}`}
              variant="gold"
              size="sm"
              className="mt-5 w-full"
            >
              <Icon name="phone" size={16} />
              {site.phoneDisplay}
            </Button>
          </aside>
        </div>
      </Section>

      {/* Beograd: postupak + dodatne sekcije pre usluga */}
      {location.isHq && (
        <Section tone="paper">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Kako izgleda saradnja
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Šest koraka od prvog poziva do izveštaja. Sedište je u Beogradu,
            pa prvi razgovor može da bude telefonom ili uživo.
          </p>
          <div className="mt-8">
            <ProcessSteps tone="dark" />
          </div>
        </Section>
      )}
      {renderExtra(beforeSections, location.isHq)}

      {/* Usluge u gradu */}
      <Section tone="paper">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">
          Detektivske usluge {location.inLoc}
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Najčešće tražene usluge {location.inLoc}. Ceo spektar dostupan je i
          na ovoj lokaciji.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlight.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
        <div className="mt-6">
          <Link
            href="/usluge"
            className="text-sm font-semibold text-gold underline underline-offset-4"
          >
            Sve detektivske usluge
          </Link>
        </div>
      </Section>

      {/* Pokrivanje terena */}
      <Section tone="white" containerSize="narrow">
        <div className="rich">
          <h2>Kako pokrivamo {location.name} i okolinu</h2>
          {location.coverage.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-line bg-paper p-6">
          <h3 className="font-display text-base font-bold">
            {location.isHq
              ? "Beogradske opštine koje pokrivamo"
              : "Mesta koja pokrivamo iz istog tima"}
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {location.nearby.map((town) => (
              <li
                key={town}
                className="rounded-full bg-white px-3 py-1 text-sm text-ink-mute shadow-soft"
              >
                {town}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Dodatne sekcije (Beograd) – posle pokrivanja */}
      {renderExtra(afterSections, location.isHq)}

      {/* FAQ */}
      <Section tone="paper" containerSize="narrow">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">
          Česta pitanja – detektiv {location.name}
        </h2>
        <div className="mt-6">
          <FaqAccordion items={location.faqs} />
        </div>
      </Section>

      {/* Korisni tekstovi (interno povezivanje ka blogu) */}
      <Section tone="white" containerSize="narrow">
        <h2 className="font-display text-xl font-bold">Korisni tekstovi</h2>
        <ul className="mt-3 space-y-2">
          {[
            "znakovi-da-vas-partner-vara",
            "da-li-je-legalno-angazovati-privatnog-detektiva",
            "koliko-kosta-privatni-detektiv-u-srbiji",
          ]
            .map((s) => posts.find((p) => p.slug === s))
            .filter((p): p is NonNullable<typeof p> => Boolean(p))
            .map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="text-gold underline underline-offset-4"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          <li>
            <Link
              href="/cenovnik"
              className="text-gold underline underline-offset-4"
            >
              Cenovnik detektivskih usluga
            </Link>
          </li>
        </ul>
      </Section>

      {/* Obližnji gradovi */}
      {neighbors.length > 0 && (
        <Section tone="paper" containerSize="narrow">
          <h2 className="font-display text-2xl font-bold">
            Obližnji gradovi koje takođe pokrivamo
          </h2>
          <p className="mt-3 text-muted">
            Lice koje pratite često živi u jednom gradu, a radi ili putuje u
            drugom. Zato isti tim pokriva i okolne gradove, a rutu planiramo
            unapred.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {neighbors.map((n) => (
              <li key={n.slug}>
                <Link
                  href={locationPath(n.slug)}
                  className="inline-flex rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink shadow-soft transition-colors hover:border-gold/40"
                >
                  Privatni detektiv {n.name}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Druge lokacije */}
      <Section tone="white">
        <h2 className="font-display text-2xl font-bold">Ostali gradovi</h2>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {others.map((l) => (
            <Link
              key={l.slug}
              href={locationPath(l.slug)}
              className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink-mute shadow-soft transition-colors hover:border-gold/40 hover:text-ink"
            >
              Privatni detektiv {l.name}
            </Link>
          ))}
        </div>
      </Section>

      <CtaBand
        title={`Detektiv za ${location.name} — pozovite bez obaveze`}
        text="Opišite situaciju u kratkom razgovoru. Dobijate iskrenu procenu, plan i okvirnu cenu, sa jasno iskazanim putnim troškom pre početka."
      />
    </>
  );
}
