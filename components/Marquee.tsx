export default function Marquee({ items }: { items: string[] }) {
  const liste = [...items, ...items];
  return (
    <div className="marquee overflow-hidden border-y border-rouge/40 bg-noir-2 py-4">
      <div className="marquee-piste">
        {liste.map((t, i) => (
          <span key={i} className="titre-argent mx-8 text-3xl uppercase whitespace-nowrap">
            {t} <span className="text-or">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
