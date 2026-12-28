import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";
import { MlsHeart } from "@/components/Heart";
import IdxGallery from "@/components/IdxGallery";
import TourForm from "@/components/TourForm";
import { bridge, esc, toDetail } from "@/lib/bridge";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const instant = false;

async function load(id: string) {
  if (!/^[A-Za-z0-9_-]{6,64}$/.test(id)) return null;
  const j = await bridge("Property", { $filter: `ListingKey eq '${esc(id)}'`, $top: "1" });
  return j.value?.[0] ? toDetail(j.value[0]) : null;
}

export async function generateMetadata({ params }: PageProps<"/listings/mls/[id]">) {
  const { id } = await params;
  const l = await load(id).catch(() => null);
  if (!l) return {};
  return pageMeta({ noindex: true, title: `${l.address}${l.price ? ` · $${l.price.toLocaleString("en-US")}` : ""}`, description: l.remarks.slice(0, 155) || `${l.address} listing details.`, path: `/listings/mls/${id}`, image: l.photo || l.photos[0] });
}

const Row = ({ k, v }: { k: string; v: string | null }) => v ? <div className="flex justify-between gap-4 border-b border-silver py-2.5 text-sm"><dt className="font-semibold text-navy">{k}</dt><dd className="text-right text-navy/75">{v}</dd></div> : null;

async function Detail({ params }: PageProps<"/listings/mls/[id]">) {
  const { id } = await params;
  const l = await load(id).catch(() => null);
  if (!l) notFound();
  const rent = /lease|rent/i.test(l.type) || (l.price != null && l.price < 30000 && /apartment|lease/i.test(l.type));
  const price = l.price ? "$" + l.price.toLocaleString("en-US") + (rent ? "/mo" : "") : "Contact for price";
  const n = (v: number | null, s = "") => (v ?  v.toLocaleString("en-US") + s : null);
  return (
    <div className="bg-silver/60">
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-6">
        <nav className="text-xs text-navy/60"><Link href="/" className="hover:underline">Home</Link> › <Link href="/listings" className="hover:underline">Property search</Link> › <span className="text-navy">{l.address}</span></nav>
        <h1 className="mt-4 text-3xl text-navy md:text-4xl">{l.address}</h1>
        <div className="mt-2 flex items-center justify-between gap-4"><p className="text-2xl font-semibold text-navy">{price}</p><MlsHeart home={{ ...l, rent }} className="relative" bordered /></div>
        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-3">
          <div className="min-w-0 space-y-8 lg:col-span-2">
            <IdxGallery photos={l.photos.length ? l.photos : l.photo ? [l.photo] : []} title={l.address} />
            <section className="rounded-lg bg-white p-7 shadow-sm">
              <h2 className="text-2xl text-navy">Overview</h2>
              <dl className="mt-4 grid gap-x-10 md:grid-cols-2">
                <Row k="Type" v={l.subtype || l.type} /><Row k="Bedrooms" v={(l.beds != null ? String(l.beds) : null)} /><Row k="Bathrooms" v={(l.baths != null ? String(l.baths) : null)} /><Row k="Living area" v={n(l.sqft, " sqft")} />
                <Row k="Year built" v={l.year ? String(l.year) : null} /><Row k="Lot size" v={n(l.lot, " sqft")} /><Row k="Garage" v={n(l.garage, " spaces")} />
                <Row k="Waterfront" v={l.waterfront == null ? null : l.waterfront ? "Yes" : "No"} /><Row k="Community" v={l.subdivision || null} />
                <Row k="HOA / maintenance" v={l.hoa ? "$" + l.hoa.toLocaleString("en-US") : null} /><Row k="Annual taxes" v={l.taxes ? "$" + l.taxes.toLocaleString("en-US") : null} /><Row k="MLS #" v={l.mls} />
              </dl>
            </section>
            {l.remarks && <section className="rounded-lg bg-white p-7 shadow-sm"><h2 className="text-2xl text-navy">Description</h2><p className="mt-4 whitespace-pre-line text-navy/80">{l.remarks}</p></section>}
            <section className="rounded-lg bg-white p-7 shadow-sm" id="enquiry">
              <h2 className="text-2xl text-navy">Ask Tony about this property</h2>
              <div className="mt-4"><EnquiryForm title={`${l.address} (MLS ${l.mls})`} /></div>
            </section>
            <p className="text-[11px] leading-relaxed text-navy/55">{l.office ? `Listing courtesy of ${l.office}. ` : ""}Listing information is provided by the MIAMI Association of REALTORS® MLS, is deemed reliable but not guaranteed, and is for consumers&rsquo; personal, non-commercial use only.</p>
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-lg border border-silver-dark bg-white p-6 shadow-md">
              <h2 className="mb-4 text-xl text-navy">Schedule a tour</h2>
              <TourForm title={`${l.address} (MLS ${l.mls})`} />
              <a href={site.whatsapp} className="mt-4 block text-center text-sm font-semibold text-navy hover:underline">Or message Tony on WhatsApp</a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function Page(props: PageProps<"/listings/mls/[id]">) {
  return <Suspense fallback={<div className="min-h-[70vh]" />}><Detail {...props} /></Suspense>;
}
