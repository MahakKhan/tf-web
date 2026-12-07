import { site } from "@/lib/site";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col gap-3">
      <a href={site.whatsapp} className="rounded-full bg-[#25d366] px-5 py-3 text-sm font-semibold text-white shadow-lg hover:brightness-110">WhatsApp</a>
      <a href={`tel:${site.tel}`} className="rounded-full bg-gold px-5 py-3 text-center text-sm font-semibold text-navy shadow-lg hover:bg-gold-light">Call</a>
    </div>
  );
}
