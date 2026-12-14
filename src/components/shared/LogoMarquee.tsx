import Image from "next/image";
import Link from "next/link";
import { clients, href, routes } from "@/lib/utils";

const clientRoutes: Record<string, string> = {
  flyr: routes.flyr,
  bidmax: routes.bidmax,
  merkko: routes.merkko,
  nutrir: routes.nutrir,
  repares: `${routes.ai}#caso-repares`,
};

/* per-logo optical sizing (Nutrir's mark is stacked/vertical, FLYR's is wide) */
const logoSizes: Record<string, string> = {
  flyr: "h-8 w-[150px]",
  bidmax: "h-10 w-[150px]",
  merkko: "h-9 w-[150px]",
  nutrir: "h-16 w-[96px]",
  repares: "h-8 w-[150px]",
};

/*
 * Marquee seam: the track animates -50%, so ONE unit must be wider than the
 * widest viewport (≈3840px). 5× the 5 clients ≈ 5.3k px per unit → no gaps.
 */
const REPEATS = 5;
const unit = Array.from({ length: REPEATS }).flatMap(() => clients);
const row = [...unit, ...unit];

export function LogoMarquee({ lang, title }: { lang: string; title: string }) {
  return (
    <div className="py-10">
      <p className="mb-8 text-center text-sm font-medium text-muted">{title}</p>
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track gap-3 px-2">
          {row.map((c, i) => (
            <Link
              key={`${c.name}-${i}`}
              href={href(lang, clientRoutes[c.href])}
              aria-hidden={i >= clients.length}
              tabIndex={i >= clients.length ? -1 : undefined}
              className="logo-cell group flex h-[88px] w-[200px] shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-2 px-6 transition duration-300 hover:-translate-y-0.5 hover:border-accent/45 hover:bg-surface dark:bg-surface dark:hover:bg-surface-2"
            >
              <span className={`relative block ${logoSizes[c.href] ?? "h-10 w-[150px]"}`}>
                {c.href === "flyr" ? (
                  <>
                    {/* FLYR's color mark is white + purple dots: crossfade to it on hover over the dark surface */}
                    <Image
                      src={c.dark}
                      alt={c.name}
                      fill
                      sizes="150px"
                      className="object-contain transition duration-300 group-hover:scale-[1.04] dark:group-hover:opacity-0"
                    />
                    <Image
                      src={c.color}
                      alt=""
                      aria-hidden
                      fill
                      sizes="150px"
                      className="object-contain opacity-0 transition duration-300 group-hover:scale-[1.04] dark:group-hover:opacity-100"
                    />
                  </>
                ) : c.href === "repares" ? (
                  <>
                    {/* navy wordmark on light, official white version on dark */}
                    <Image
                      src={c.color}
                      alt={c.name}
                      fill
                      sizes="150px"
                      className="object-contain transition duration-300 group-hover:scale-[1.04] dark:hidden"
                    />
                    <Image
                      src={c.dark}
                      alt={c.name}
                      fill
                      sizes="150px"
                      className="hidden object-contain transition duration-300 group-hover:scale-[1.04] dark:block"
                    />
                  </>
                ) : (
                  <Image
                    src={c.color}
                    alt={c.name}
                    fill
                    sizes="150px"
                    className="object-contain transition duration-300 group-hover:scale-[1.04]"
                  />
                )}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
