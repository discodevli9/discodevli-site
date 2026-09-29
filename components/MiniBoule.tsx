// Petite boule à facettes décorative en CSS pur
export default function MiniBoule({ taille = 48, className = "" }: { taille?: number; className?: string }) {
  return <span aria-hidden className={`mini-boule ${className}`} style={{ width: taille, height: taille }} />;
}
