// Texte modifiable dans le CMS : un retour à la ligne = nouveau paragraphe, **mots** = mis en avant en rouge
export default function TexteRiche({ texte, className = "" }: { texte: string; className?: string }) {
  return (
    <>
      {texte.split("\n").map((ligne, i) => (
        <p key={i} className={`${className} ${i ? "mt-3" : ""}`}>
          {ligne.split(/\*\*(.+?)\*\*/g).map((morceau, j) =>
            j % 2 ? <strong key={j} className="font-semibold text-rouge-vif">{morceau}</strong> : morceau)}
        </p>
      ))}
    </>
  );
}
