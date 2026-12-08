import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
import { getPost, getPosts } from "@/lib/posts";
import { T } from "@/lib/i18n";
import { pageMeta, breadcrumbs, abs, SITE_NAME } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export async function generateStaticParams() { return (await getPosts()).map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params; const a = (await getPost(slug));
  return a ? pageMeta({ title: a.title, description: a.excerpt, path: `/news/${a.slug}`, image: a.image, type: "article" }) : {};
}

async function Article({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const a = (await getPost(slug));
  if (!a) notFound();
  const more = (await getPosts()).filter((x) => x.slug !== a.slug && x.kind === a.kind).slice(0, 2);
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.excerpt, image: abs(a.image), mainEntityOfPage: abs(`/news/${a.slug}`),
      author: { "@type": "Person", name: "Tony Fakiri" }, publisher: { "@id": abs("/#agent") }, about: a.city ? `${a.city}, Florida real estate` : "South Florida real estate" },
    breadcrumbs([["Home", "/"], ["News", "/news"], [a.title, `/news/${a.slug}`]]),
  ];
  return (
    <article>
      <JsonLd data={ld} />
      <div className="relative h-72 bg-navy md:h-96"><Image src={a.image} alt="" fill priority sizes="100vw" className="object-cover opacity-50" />
        <div className="relative mx-auto flex h-full max-w-3xl flex-col justify-end px-5 pb-10 text-white"><Link href="/news" className="text-sm text-navy hover:underline">‹ News</Link><h1 className="mt-3 text-3xl md:text-5xl">{a.title}</h1><p className="mt-2 text-sm text-white/70">{a.kind === "local" ? `${a.city} · ${a.date} · ` : ""}{a.read}</p></div></div>
      <div className="mx-auto max-w-3xl space-y-5 px-5 py-14 text-lg leading-relaxed text-navy/85">
        {a.body.map((p, i) => <p key={i}>{p}</p>)}
        <p className="rounded bg-silver px-4 py-3 text-sm text-navy"><T>General information only, not legal, tax or financial advice. Speak to a qualified professional about your situation.</T></p>
      </div>
      <section className="bg-silver py-14"><div className="mx-auto max-w-3xl px-5"><h2 className="mb-6 text-center text-3xl text-navy"><T>Questions? Ask Tony</T></h2><LeadForm /></div></section>
      <section className="mx-auto max-w-7xl px-5 py-14"><h2 className="text-2xl text-navy">{a.kind === "local" ? <T>More local news</T> : <T>More guides</T>}</h2><div className="mt-6 grid gap-6 md:grid-cols-2">{more.map((m) => <Link key={m.slug} href={`/news/${m.slug}`} className="rounded-lg border border-silver-dark p-6 hover:shadow-lg"><h3 className="text-xl text-navy">{m.title}</h3><p className="mt-2 text-sm text-navy/70">{m.excerpt}</p></Link>)}</div></section>
    </article>
  );
}

// `params` is request data: reading it inside Suspense lets pages added later in the admin render on demand.
export default function Page(props: PageProps<"/news/[slug]">) {
  return <Suspense fallback={<div className="min-h-[70vh]" />}><Article {...props} /></Suspense>;
}
