import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";

/** „Ko stoji iza agencije" – povezuje klijenta sa konkretnom osobom (poverenje). */
export function OwnerCard({
  tone = "white",
  compact = false,
}: {
  tone?: "white" | "paper";
  /** Kratka verzija za početnu: slika, ime, jedna linija i link na O nama */
  compact?: boolean;
}) {
  const o = site.owner;
  if (compact) {
    // Početna: veća kartica poverenja sa pozivom na akciju
    return (
      <Section tone={tone}>
        <div className="mx-auto grid max-w-5xl items-center gap-8 rounded-3xl border border-line bg-paper p-6 shadow-soft sm:p-10 md:grid-cols-[auto_1fr]">
          {o.photo && (
            <div className="relative mx-auto h-48 w-48 shrink-0 overflow-hidden rounded-2xl border border-line shadow-card sm:h-56 sm:w-56">
              <Image
                src={o.photo}
                alt={`${o.name}, ${o.jobTitle.toLowerCase()}`}
                fill
                sizes="224px"
                className="object-cover"
              />
            </div>
          )}
          <div className="text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Ko vodi agenciju
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
              {o.name}
            </h2>
            <p className="mt-2 text-lg font-medium text-ink-mute">{o.headline}</p>
            <p className="mt-3 text-muted">{o.summary}</p>
            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
              <Button href={`tel:${site.phoneHref}`} variant="gold" size="md">
                <Icon name="phone" size={18} />
                Pozovite {site.phoneDisplay}
              </Button>
              <Link
                href="/o-nama"
                className="text-sm font-semibold text-gold underline underline-offset-4"
              >
                Više o nama
              </Link>
            </div>
          </div>
        </div>
      </Section>
    );
  }
  return (
    <Section tone={tone}>
      <div className="mx-auto grid max-w-4xl items-center gap-8 md:grid-cols-[auto_1fr]">
        {o.photo && (
          <div className="relative mx-auto h-40 w-40 shrink-0 overflow-hidden rounded-2xl border border-line shadow-card md:h-48 md:w-48">
            <Image
              src={o.photo}
              alt={`${o.name}, ${o.jobTitle.toLowerCase()}`}
              fill
              sizes="192px"
              className="object-cover"
            />
          </div>
        )}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Ko vodi agenciju
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
            {o.name}, {o.jobTitle.toLowerCase()}
          </h2>
          <p className="mt-2 text-base font-medium text-ink-mute">{o.headline}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {o.credentials.map((c) => (
              <li
                key={c}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1.5 text-sm text-ink-mute"
              >
                <Icon name="checkCircle" size={14} />
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <a
              href={o.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              className="font-semibold text-gold underline underline-offset-4"
            >
              {o.name} na LinkedIn-u
            </a>
          </p>
        </div>
      </div>
    </Section>
  );
}
