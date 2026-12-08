import Image from "next/image";
import { BLUR } from "@/lib/blur";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { neighborhoods } from "@/lib/neighborhoods";
import { T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "South Florida Neighborhood Guides: Miami, Broward & Palm Beach", description: "Explore Brickell, Miami Beach, Aventura, Coral Gables, Weston, Fort Lauderdale, Boca Raton and more. Local guides to homes and condos for sale in each South Florida neighborhood.", path: "/neighborhoods" });
const counties = ["Miami-Dade", "Broward", "Palm Beach"] as const;

export default function Neighborhoods() {
  return (
    <>
      <PageHero eyebrow="South Florida" title="Explore the Neighborhoods" image="/site/hero-boardwalk.jpg">
        <T>From oceanfront towers to quiet family communities, find the area that fits how you want to live.</T>
      </PageHero>
      <div className="mx-auto max-w-7xl px-5 py-16">
        {counties.map((c) => {
          const list = Object.entries(neighborhoods).filter(([, n]) => n.county === c);
          return (
            <section key={c} className="mb-14">
              <h2 className="text-3xl text-navy">{c} County</h2>
              <div className="mt-3 h-px w-16 bg-navy" />
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {list.map(([slug, n]) => (
                  <Link key={slug} href={`/neighborhoods/${slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-lg bg-navy">
                    <Image src={n.image} alt="" fill sizes="33vw" className="object-cover opacity-80 transition duration-500 group-hover:scale-105" placeholder="blur" blurDataURL={BLUR} loading="eager" />
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy-deep/90 to-transparent p-6 text-white">
                      <h3 className="text-2xl">{n.name}</h3>
                      <p className="mt-1 line-clamp-2 text-sm text-white/80">{n.blurb}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
