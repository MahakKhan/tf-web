import { site } from "@/lib/site";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-3 left-3 z-40 flex flex-col gap-2 md:hidden">
      <a href={site.whatsapp} className="rounded-full border border-white/40 bg-navy px-3.5 py-2 text-xs font-semibold text-white shadow-lg hover:bg-navy-soft">WhatsApp</a>
      <a href={`tel:${site.tel}`} className="rounded-full border border-navy bg-white px-3.5 py-2 text-center text-xs font-semibold text-navy shadow-lg hover:bg-silver">Call</a>
    </div>
  );
}
