export default function Legal({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-4xl text-navy">{title}</h1>
      <p className="mt-2 rounded bg-cream px-4 py-2 text-sm text-navy">Draft text. To be reviewed by a qualified attorney before launch.</p>
      {sections.map(([h, p]) => (<section key={h} className="mt-8"><h2 className="text-2xl text-navy">{h}</h2><p className="mt-2 text-navy/80">{p}</p></section>))}
    </div>
  );
}
