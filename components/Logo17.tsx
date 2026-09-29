// Logo "17" dans l'esprit du logo Studio 54 : un chiffre plein, un chiffre en traits fins qui passe par-dessus
const TRAITS_7 = "M84 26 H208 L142 138 M152 84 H196";

export default function Logo17({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 150" className={className} role="img" aria-label="Studio 17">
      {/* "1" plein */}
      <path d="M34 44 L92 12 H118 V138 H80 V56 L34 74 Z" fill="currentColor" />
      {/* "7" en traits fins, avec une découpe noire pour l'effet imbriqué */}
      <path d={TRAITS_7} fill="none" stroke="#000" strokeWidth="17" strokeLinecap="square" strokeLinejoin="miter" />
      <path d={TRAITS_7} fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}
