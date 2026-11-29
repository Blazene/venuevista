const swatches = [
  ["paper", "bg-paper"], ["sand", "bg-sand"], ["ink", "bg-ink"],
  ["stone", "bg-stone"], ["line", "bg-line"], ["brass", "bg-brass"], ["forest", "bg-forest"],
];

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-36">
      <p className="eyebrow">Design system check</p>
      <h1 className="mt-4 font-display text-6xl font-light leading-[0.95] tracking-tight md:text-8xl">
        Find the place where <em className="text-brass">it happens.</em>
      </h1>
      <p className="mt-8 max-w-xl text-base leading-relaxed text-stone md:text-lg">
        Fraunces for headings, Manrope for body. Ivory paper, ink text, one brass accent.
      </p>
      <div className="mt-10 flex gap-3">
        <button className="rounded-full bg-ink px-7 py-3 text-sm font-semibold text-paper transition hover:bg-brass">
          Explore venues
        </button>
        <button className="rounded-full border border-line px-7 py-3 text-sm font-semibold transition hover:border-ink">
          How it works
        </button>
      </div>
      <div className="mt-16 grid grid-cols-3 gap-4 md:grid-cols-7">
        {swatches.map(([name, cls]) => (
          <div key={name}>
            <div className={`${cls} h-20 rounded-[1.25rem] border border-line`} />
            <p className="mt-2 text-xs text-stone">{name}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
