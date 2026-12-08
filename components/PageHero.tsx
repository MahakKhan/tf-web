import Image from "next/image";

export default function PageHero({ eyebrow, title, image, dim = 40, children }: { eyebrow?: string; title: string; image: string; dim?: number; children?: React.ReactNode }) {
  return (
    <section className="relative bg-navy text-white">
      <Image src={image} alt="" fill priority className="object-cover" style={{ opacity: dim / 100 }} />
      <div className="relative mx-auto max-w-7xl px-5 py-24">
        {eyebrow && <p className="mb-3 text-sm uppercase tracking-[0.25em] text-white">{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl md:text-5xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg text-white/85">{children}</div>}
      </div>
    </section>
  );
}
